import Transaction from "../models/Transaction.js";
import { uploadFileToStorage } from "../middleware/upload.js";

// @desc    Get all transactions for current user
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({
      date: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch transactions",
    });
  }
};

// @desc    Create a new transaction
// @route   POST /api/transactions
// @access  Private
export const createTransaction = async (req, res) => {
  try {
    let receiptUrl = "";
    let receiptPublicId = "";

    if (req.file) {
      const uploadResult = await uploadFileToStorage(req.file, "fintrack_receipts");
      if (uploadResult) {
        receiptUrl = uploadResult.url;
        receiptPublicId = uploadResult.public_id;
      }
    }

    const { title, amount, category, type, date, notes } = req.body;

    const transaction = await Transaction.create({
      user: req.user.id,
      title,
      amount: Number(amount),
      category,
      type,
      date,
      notes: notes || "",
      receipt: receiptUrl || req.body.receipt || "",
      receiptPublicId: receiptPublicId || req.body.receiptPublicId || "",
    });

    res.status(201).json({
      success: true,
      data: transaction,
      message: "Transaction created successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to create transaction",
    });
  }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Private
export const updateTransaction = async (req, res) => {
  try {
    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // Verify ownership
    if (transaction.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this transaction",
      });
    }

    const updates = {
      title: req.body.title,
      amount: req.body.amount ? Number(req.body.amount) : undefined,
      category: req.body.category,
      type: req.body.type,
      date: req.body.date,
      notes: req.body.notes,
    };

    if (req.file) {
      const uploadResult = await uploadFileToStorage(req.file, "fintrack_receipts");
      if (uploadResult) {
        updates.receipt = uploadResult.url;
        updates.receiptPublicId = uploadResult.public_id;
      }
    } else if (req.body.receipt !== undefined) {
      updates.receipt = req.body.receipt;
    }

    // Clean undefined fields
    Object.keys(updates).forEach(
      (k) => updates[k] === undefined && delete updates[k]
    );

    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      updates,
      { returnDocument: "after", runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: transaction,
      message: "Transaction updated successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update transaction",
    });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    if (transaction.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this transaction",
      });
    }

    await transaction.deleteOne();

    res.status(200).json({
      success: true,
      data: req.params.id,
      message: "Transaction deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete transaction",
    });
  }
};

// @desc    Upload standalone receipt image
// @route   POST /api/transactions/upload-receipt
// @access  Private
export const uploadReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please choose an image or PDF to upload",
      });
    }

    const uploadResult = await uploadFileToStorage(req.file, "fintrack_receipts");

    res.status(200).json({
      success: true,
      receiptUrl: uploadResult.url,
      receiptPublicId: uploadResult.public_id,
      message: "Receipt uploaded successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to upload receipt",
    });
  }
};

