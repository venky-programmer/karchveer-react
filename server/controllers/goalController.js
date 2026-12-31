import Goal from "../models/Goal.js";
import crypto from "crypto";

// @desc    Get all goals for current user
// @route   GET /api/goals
// @access  Private
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: goals.length,
      data: goals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch goals",
    });
  }
};

// @desc    Create a new goal
// @route   POST /api/goals
// @access  Private
export const createGoal = async (req, res) => {
  try {
    const {
      name,
      category,
      targetAmount,
      currentAmount,
      monthlyContribution,
      startDate,
      targetDate,
      priority,
      notes,
    } = req.body;

    const initialAmount = Number(currentAmount) || 0;

    const history = initialAmount > 0
      ? [
          {
            id: crypto.randomUUID(),
            date: startDate || new Date().toISOString().split("T")[0],
            amount: initialAmount,
            note: "Initial starting balance",
          },
        ]
      : [];

    const goal = await Goal.create({
      user: req.user.id,
      name,
      category: category || "Savings",
      targetAmount: Number(targetAmount),
      currentAmount: initialAmount,
      monthlyContribution: Number(monthlyContribution) || 0,
      startDate: startDate || new Date().toISOString().split("T")[0],
      targetDate,
      priority: priority || "Medium",
      notes: notes || "",
      history,
    });

    res.status(201).json({
      success: true,
      data: goal,
      message: "Financial goal created successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to create goal",
    });
  }
};

// @desc    Update a goal
// @route   PUT /api/goals/:id
// @access  Private
export const updateGoal = async (req, res) => {
  try {
    let goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this goal",
      });
    }

    const updates = {
      name: req.body.name,
      category: req.body.category,
      targetAmount: req.body.targetAmount !== undefined ? Number(req.body.targetAmount) : undefined,
      currentAmount: req.body.currentAmount !== undefined ? Number(req.body.currentAmount) : undefined,
      monthlyContribution: req.body.monthlyContribution !== undefined ? Number(req.body.monthlyContribution) : undefined,
      targetDate: req.body.targetDate,
      priority: req.body.priority,
      notes: req.body.notes,
    };

    Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);

    goal = await Goal.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: goal,
      message: "Goal updated successfully!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update goal",
    });
  }
};

// @desc    Delete a goal
// @route   DELETE /api/goals/:id
// @access  Private
export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this goal",
      });
    }

    await goal.deleteOne();

    res.status(200).json({
      success: true,
      data: req.params.id,
      message: "Goal deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete goal",
    });
  }
};

// @desc    Add contribution/deposit to a goal
// @route   POST /api/goals/:id/contributions
// @access  Private
export const addGoalContribution = async (req, res) => {
  try {
    const { amount, note, date } = req.body;
    const numAmount = Number(amount);

    if (!numAmount || numAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Contribution amount must be greater than 0",
      });
    }

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to deposit to this goal",
      });
    }

    const contribution = {
      id: crypto.randomUUID(),
      date: date || new Date().toISOString().split("T")[0],
      amount: numAmount,
      note: note || "Savings contribution",
    };

    goal.currentAmount = (goal.currentAmount || 0) + numAmount;
    goal.history.unshift(contribution);

    await goal.save();

    res.status(200).json({
      success: true,
      data: goal,
      message: `Successfully contributed ${numAmount} to ${goal.name}!`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to add contribution",
    });
  }
};

