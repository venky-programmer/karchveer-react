import Budget from "../models/Budget.js";

// @desc    Get all budgets for current user
// @route   GET /api/budgets
// @access  Private
export const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user.id }).sort({
      month: -1,
      category: 1,
    });

    res.status(200).json({
      success: true,
      count: budgets.length,
      data: budgets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch budgets",
    });
  }
};

// @desc    Create a new budget
// @route   POST /api/budgets
// @access  Private
export const createBudget = async (req, res) => {
  try {
    const { month, category, amount } = req.body;

    if (!month || !category || !amount) {
      return res.status(400).json({
        success: false,
        message: "Please provide month, category, and amount",
      });
    }

    // Check duplicate
    const existing = await Budget.findOne({
      user: req.user.id,
      month,
      category,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: `A budget for "${category}" in ${month} already exists!`,
      });
    }

    const budget = await Budget.create({
      user: req.user.id,
      month,
      category,
      amount: Number(amount),
    });

    res.status(201).json({
      success: true,
      data: budget,
      message: "Budget added successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to create budget",
    });
  }
};

// @desc    Update a budget
// @route   PUT /api/budgets/:id
// @access  Private
export const updateBudget = async (req, res) => {
  try {
    let budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    if (budget.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this budget",
      });
    }

    const { month, category, amount } = req.body;

    // Check duplicate if month or category is being changed
    if ((month && month !== budget.month) || (category && category !== budget.category)) {
      const duplicate = await Budget.findOne({
        user: req.user.id,
        month: month || budget.month,
        category: category || budget.category,
        _id: { $ne: budget._id },
      });

      if (duplicate) {
        return res.status(400).json({
          success: false,
          message: `A budget for that category and month already exists`,
        });
      }
    }

    budget = await Budget.findByIdAndUpdate(
      req.params.id,
      {
        month: month || budget.month,
        category: category || budget.category,
        amount: amount !== undefined ? Number(amount) : budget.amount,
      },
      { returnDocument: "after", runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: budget,
      message: "Budget updated successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update budget",
    });
  }
};

// @desc    Delete a budget
// @route   DELETE /api/budgets/:id
// @access  Private
export const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    if (budget.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this budget",
      });
    }

    await budget.deleteOne();

    res.status(200).json({
      success: true,
      data: req.params.id,
      message: "Budget deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete budget",
    });
  }
};

