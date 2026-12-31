import { getJwtSecret } from "./config/env.js";
import express from "express";
import cors from "cors";
import path from "path";
import connectDB from "./config/db.js";
import { securityHeaders, createRateLimiter } from "./middleware/security.js";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";
import goalRoutes from "./routes/goalRoutes.js";
import seedRoutes from "./routes/seedRoutes.js";

// Validate required secrets before booting (throws in production if JWT_SECRET is missing)
getJwtSecret();

// Connect to MongoDB
connectDB();

const app = express();

// Trust Render / reverse-proxy headers for accurate rate-limit IPs
app.set("trust proxy", 1);
app.disable("x-powered-by");

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  ...(process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map((url) =>
        url.trim().replace(/\/+$/, "")
      )
    : []),
].filter(Boolean);

// Security & CORS Middlewares
app.use(securityHeaders);
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser / same-origin requests with no Origin header
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(
  "/api",
  createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 300,
    message: "Too many API requests. Please slow down.",
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Static folder for uploaded files (receipts/avatars fallback)
app.use(
  "/uploads",
  express.static(path.resolve("uploads"), {
    setHeaders: (res) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
    },
  })
);

// Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/seed", seedRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Karchveer API is active and running",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler for unknown routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.originalUrl}`,
  });
});

// Centralized Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal Server Error";

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate value entered for ${field}. Please use another value.`;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Multer error
  if (err.name === "MulterError") {
    statusCode = 400;
    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Uploaded file is too large. Maximum size is 5MB.";
    }
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Karchveer Server running in ${process.env.NODE_ENV || "development"} mode on http://localhost:${PORT}`);
});

