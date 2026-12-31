import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    amount: {
      type: Number,
      required: [true, "Please add an amount"],
      min: [1, "Amount must be at least 1"],
    },
    category: {
      type: String,
      required: [true, "Please select a category"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Please select a type"],
      enum: ["income", "expense"],
    },
    date: {
      type: String,
      required: [true, "Please select a date"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"],
    },
    receipt: {
      type: String,
      default: "",
    },
    receiptPublicId: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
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

// Index for user queries and date sorting
TransactionSchema.index({ user: 1, date: -1 });

export default mongoose.model("Transaction", TransactionSchema);

