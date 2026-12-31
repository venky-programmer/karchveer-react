import mongoose from "mongoose";

const GoalHistorySchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    date: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    note: {
      type: String,
      default: "Contribution",
    },
  },
  { _id: false }
);

const GoalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Please add a goal name"],
      trim: true,
    },
    category: {
      type: String,
      default: "Savings",
    },
    targetAmount: {
      type: Number,
      required: [true, "Please add a target amount"],
      min: [1, "Target amount must be at least 1"],
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    monthlyContribution: {
      type: Number,
      default: 0,
      min: 0,
    },
    startDate: {
      type: String,
      default: () => new Date().toISOString().split("T")[0],
    },
    targetDate: {
      type: String,
      required: [true, "Please add a target completion date"],
    },
    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium",
    },
    notes: {
      type: String,
      default: "",
    },
    history: [GoalHistorySchema],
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

GoalSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Goal", GoalSchema);

