import "../config/env.js";

import mongoose from "mongoose";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import Goal from "../models/Goal.js";
import { generateDummyData } from "../utils/dummyData.js";

const seed = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/karchveer";
    console.log(`🔌 Connecting to MongoDB: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    // Create or find demo user
    let user = await User.findOne({ email: "demo@fintrackpro.com" });
    if (!user) {
      user = await User.create({
        name: "Alex Morgan",
        email: "demo@fintrackpro.com",
        password: "password123",
        bio: "Senior Product Designer & avid traveler managing monthly cashflow.",
        phone: "+91 98765 43210",
        currency: "INR",
      });
      console.log("👤 Created Demo User: demo@fintrackpro.com (password: password123)");
    } else {
      console.log("👤 Found existing Demo User: demo@fintrackpro.com");
    }

    // Clean previous data for demo user
    await Transaction.deleteMany({ user: user._id });
    await Budget.deleteMany({ user: user._id });
    await Goal.deleteMany({ user: user._id });

    const { transactions, budgets, goals } = generateDummyData(user._id);

    const insertedTransactions = await Transaction.insertMany(transactions);
    const insertedBudgets = await Budget.insertMany(budgets);
    const insertedGoals = await Goal.insertMany(goals);

    const expenseCount = insertedTransactions.filter((t) => t.type === "expense").length;
    const incomeCount = insertedTransactions.filter((t) => t.type === "income").length;

    console.log("-----------------------------------------");
    console.log(`✅ Seeded ${expenseCount} dummy expenses!`);
    console.log(`✅ Seeded ${incomeCount} dummy income records!`);
    console.log(`✅ Seeded ${insertedBudgets.length} monthly category budgets!`);
    console.log(`✅ Seeded ${insertedGoals.length} financial goals with deposit history!`);
    console.log("-----------------------------------------");
    console.log("🎉 Database ready for testing!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
};

seed();

