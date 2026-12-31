import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import Goal from "../models/Goal.js";
import { generateDummyData } from "../utils/dummyData.js";

// @desc    Seed 50 dummy expenses, budgets and goals for current user
// @route   POST /api/seed
// @access  Private
export const seedUserData = async (req, res) => {
  try {
    if (
      process.env.NODE_ENV === "production" &&
      process.env.ALLOW_SEED !== "true"
    ) {
      return res.status(403).json({
        success: false,
        message: "Demo data seeding is disabled in production.",
      });
    }

    const userId = req.user.id;
    const { reset = false } = req.body;

    if (reset) {
      // Clear previous user data
      await Transaction.deleteMany({ user: userId });
      await Budget.deleteMany({ user: userId });
      await Goal.deleteMany({ user: userId });
    }

    const { transactions, budgets, goals } = generateDummyData(userId);

    const insertedTransactions = await Transaction.insertMany(transactions);
    
    // Budgets might have duplicates if not reset, insert with error handling or upsert
    const insertedBudgets = [];
    for (const b of budgets) {
      try {
        const doc = await Budget.findOneAndUpdate(
          { user: userId, month: b.month, category: b.category },
          b,
          { upsert: true, returnDocument: "after" }
        );
        insertedBudgets.push(doc);
      } catch (err) {
        // Skip duplicate
      }
    }

    const insertedGoals = await Goal.insertMany(goals);

    const expenseCount = insertedTransactions.filter((t) => t.type === "expense").length;

    res.status(200).json({
      success: true,
      message: `Successfully seeded ${expenseCount} dummy expenses, ${insertedBudgets.length} budgets, and ${insertedGoals.length} goals!`,
      data: {
        transactions: insertedTransactions,
        budgets: insertedBudgets,
        goals: insertedGoals,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to seed dummy data",
    });
  }
};

