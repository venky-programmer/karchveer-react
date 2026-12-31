import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    month: {
      type: String,
      required: [true, "Please add a budget month"],
      match: [/^\d{4}-\d{2}$/, "Month must be in YYYY-MM format"],
    },
    category: {
      type: String,
      required: [true, "Please select a category"],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "Please add a budget amount"],
      min: [1, "Budget amount must be greater than 0"],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      },
    },
  }
);

// Compound index to prevent duplicate budget limits for same user + month + category
BudgetSchema.index({ user: 1, month: 1, category: 1 }, { unique: true });

export default mongoose.model("Budget", BudgetSchema);

