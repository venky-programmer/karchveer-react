import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { ACTIONS } from "../../constants/actionTypes";
import { GOAL_CATEGORIES } from "../../constants/appConstants";
import { showSuccessToast, showErrorToast } from "../../utils/toast";
import { FiX, FiCheck, FiTarget, FiDollarSign, FiCalendar, FiFlag, FiLayers } from "react-icons/fi";

const GOAL_TEMPLATES = [
  {
    label: "Emergency Fund",
    icon: "🛡️",
    name: "Emergency Fund Reserve",
    category: "Emergency Fund",
    targetAmount: 300000,
    currentAmount: 50000,
    monthlyContribution: 15000,
    priority: "High",
    targetMonthsAhead: 18,
    notes: "6 months of essential living expenses safety buffer",
  },
  {
    label: "Vacation Goal",
    icon: "✈️",
    name: "Annual Vacation Getaway",
    category: "Vacation",
    targetAmount: 150000,
    currentAmount: 20000,
    monthlyContribution: 12000,
    priority: "Medium",
    targetMonthsAhead: 12,
    notes: "Flights, luxury stay, and experiential travel funds",
  },
  {
    label: "Car Goal",
    icon: "🚗",
    name: "New Car Down Payment",
    category: "Car",
    targetAmount: 600000,
    currentAmount: 100000,
    monthlyContribution: 25000,
    priority: "High",
    targetMonthsAhead: 20,
    notes: "Down payment, registration, and EV charging setup",
  },
  {
    label: "House Goal",
    icon: "🏠",
    name: "Dream Home Down Payment",
    category: "House",
    targetAmount: 2500000,
    currentAmount: 250000,
    monthlyContribution: 45000,
    priority: "High",
    targetMonthsAhead: 48,
    notes: "Property down payment, interior design, and registration",
  },
  {
    label: "Savings Goals",
    icon: "💰",
    name: "Long-term Wealth Builder",
    category: "Savings",
    targetAmount: 500000,
    currentAmount: 80000,
    monthlyContribution: 20000,
    priority: "Medium",
    targetMonthsAhead: 24,
    notes: "Disciplined personal wealth & investment corpus",
  },
];

const GoalFormModal = ({ isOpen, editingGoal, onClose }) => {
  const { addGoal, updateGoal } = useContext(AppContext);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      category: "Savings",
      targetAmount: "",
      currentAmount: "",
      monthlyContribution: "",
      targetDate: "",
      priority: "Medium",
      notes: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (editingGoal) {
        reset({
          name: editingGoal.name || "",
          category: editingGoal.category || "Savings",
          targetAmount: editingGoal.targetAmount || "",
          currentAmount: editingGoal.currentAmount || 0,
          monthlyContribution: editingGoal.monthlyContribution || "",
          targetDate: editingGoal.targetDate || "",
          priority: editingGoal.priority || "Medium",
          notes: editingGoal.notes || "",
        });
      } else {
        // Default target date: 1 year from now
        const defaultDate = new Date();
        defaultDate.setFullYear(defaultDate.getFullYear() + 1);
        const dateStr = defaultDate.toISOString().split("T")[0];

        reset({
          name: "",
          category: "Savings",
          targetAmount: "",
          currentAmount: 0,
          monthlyContribution: "",
          targetDate: dateStr,
          priority: "Medium",
          notes: "",
        });
      }
    }
  }, [isOpen, editingGoal, reset]);

  if (!isOpen) return null;

  const handleApplyTemplate = (template) => {
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + (template.targetMonthsAhead || 12));
    const dateStr = targetDate.toISOString().split("T")[0];

    setValue("name", template.name);
    setValue("category", template.category);
    setValue("targetAmount", template.targetAmount);
    setValue("currentAmount", template.currentAmount);
    setValue("monthlyContribution", template.monthlyContribution);
    setValue("targetDate", dateStr);
    setValue("priority", template.priority);
    setValue("notes", template.notes);
  };

  const onSubmit = async (data) => {
    const targetAmount = Number(data.targetAmount);
    const currentAmount = Number(data.currentAmount) || 0;
    const monthlyContribution = Number(data.monthlyContribution) || 0;

    if (targetAmount <= 0) {
      showErrorToast("Target amount must be greater than 0");
      return;
    }

    const goalId = editingGoal?.id || editingGoal?._id;

    try {
      if (editingGoal) {
        await updateGoal(goalId, {
          name: data.name.trim(),
          category: data.category,
          targetAmount,
          currentAmount,
          monthlyContribution,
          targetDate: data.targetDate,
          priority: data.priority,
          notes: data.notes?.trim() || "",
        });
        showSuccessToast(`Goal "${data.name}" updated successfully!`, "✏️");
      } else {
        await addGoal({
          name: data.name.trim(),
          category: data.category,
          targetAmount,
          currentAmount,
          monthlyContribution,
          startDate: new Date().toISOString().split("T")[0],
          targetDate: data.targetDate,
          priority: data.priority,
          notes: data.notes?.trim() || "",
        });
        showSuccessToast(`Goal "${data.name}" created successfully!`, "🎯");
      }
      onClose();
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save goal"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-100 my-4 sm:my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between">
          <div>
            {/* <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Module 5 • Goals
            </span> */}
            <h3 className="text-lg sm:text-xl font-bold mt-0.5">
              {editingGoal ? "Edit Financial Goal" : "Create New Financial Goal"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all cursor-pointer"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 max-h-[82vh] overflow-y-auto">
          {/* Quick Preset Templates (Only in Create mode) */}
          {!editingGoal && (
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                ⚡ Quick Start Templates (Click to Auto-fill)
              </label>
              <div className="flex flex-wrap gap-2">
                {GOAL_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => handleApplyTemplate(tpl)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 border border-slate-200 rounded-xl text-xs font-semibold text-gray-700 transition-all cursor-pointer shadow-2xs"
                  >
                    <span>{tpl.icon}</span>
                    <span>{tpl.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Goal Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Goal Title / Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <FiTarget />
                </div>
                <input
                  type="text"
                  placeholder="e.g. Emergency Fund 6 Months, Vacation to Bali, New Car"
                  {...register("name", { required: "Goal name is required" })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Category & Priority Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Category *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiLayers />
                  </div>
                  <select
                    {...register("category", { required: "Category is required" })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 cursor-pointer"
                  >
                    {GOAL_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Priority
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiFlag />
                  </div>
                  <select
                    {...register("priority")}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 cursor-pointer"
                  >
                    <option value="High">🔴 High Priority</option>
                    <option value="Medium">🟡 Medium Priority</option>
                    <option value="Low">🟢 Low Priority</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Target Amount & Initial Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Target Amount (₹) *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiDollarSign />
                  </div>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    placeholder="e.g. 500000"
                    {...register("targetAmount", {
                      required: "Target amount is required",
                      min: { value: 1, message: "Target must be greater than 0" },
                    })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                  />
                </div>
                {errors.targetAmount && (
                  <p className="text-red-500 text-xs mt-1">{errors.targetAmount.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Current Saved Amount (₹)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiDollarSign />
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="e.g. 150000"
                    {...register("currentAmount")}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                  />
                </div>
              </div>
            </div>

            {/* Monthly Contribution & Target Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Planned Monthly Savings (₹)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiDollarSign />
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="e.g. 15000 / month"
                    {...register("monthlyContribution")}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                  />
                </div>
                <p className="text-[11px] text-gray-400 mt-1">
                  Used to estimate your completion date automatically
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Target Deadline Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FiCalendar />
                  </div>
                  <input
                    type="date"
                    {...register("targetDate")}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-gray-400 mt-1">
                  Target finish date to calculate pacing & timeline
                </p>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Notes & Description (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Add any reminders, bank details, or motivation notes..."
                {...register("notes")}
                className="w-full p-3 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-100 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FiCheck />
                <span>{editingGoal ? "Save Changes" : "Create Goal"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GoalFormModal;

