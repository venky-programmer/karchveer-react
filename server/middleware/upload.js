import multer from "multer";
import path from "path";
import fs from "fs";
import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";

// Ensure local uploads directory exists
const uploadDir = path.resolve("uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer memory storage (allows uploading to Cloudinary stream or saving to disk)
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only image files (JPG, PNG, WEBP) and PDFs are allowed!"));
  },
});

/**
 * Upload helper that uploads buffer to Cloudinary or saves to local disk
 */
export const uploadFileToStorage = async (file, folder = "fintrack") => {
  if (!file) return null;

  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder, resource_type: "auto" },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload failed, falling back to local file:", error);
            saveLocally(file, resolve, reject);
          } else {
            resolve({
              url: result.secure_url,
              public_id: result.public_id,
            });
          }
        }
      );
      uploadStream.end(file.buffer);
    });
  }

  return new Promise((resolve, reject) => {
    saveLocally(file, resolve, reject);
  });
};

function saveLocally(file, resolve, reject) {
  try {
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, file.buffer);
    resolve({
      url: `/uploads/${filename}`,
      public_id: filename,
    });
  } catch (err) {
    reject(err);
  }
}

