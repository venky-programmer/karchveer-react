import { useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { AppContext } from "../../context/AppContext";
import { showSuccessToast, showErrorToast } from "../../utils/toast";

const BudgetForm = ({ editingBudget, setEditingBudget, defaultMonth }) => {
  const { state, addBudget, updateBudget } = useContext(AppContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      month: defaultMonth || "",
      category: "",
      amount: "",
    },
  });

  // Sync defaultMonth or editingBudget
  useEffect(() => {
    if (editingBudget) {
      reset({
        month: editingBudget.month,
        category: editingBudget.category,
        amount: editingBudget.amount,
      });
    } else {
      reset({
        month: defaultMonth || new Date().toISOString().substring(0, 7),
        category: "",
        amount: "",
      });
    }
  }, [editingBudget, defaultMonth, reset]);

  const onSubmit = async (data) => {
    const formattedAmount = Number(data.amount);
    const budgetId = editingBudget?.id || editingBudget?._id;

    // Validate: uniqueness of category + month (excluding the budget currently being edited)
    const duplicate = state.budgets.find(
      (b) =>
        b.month === data.month &&
        b.category === data.category &&
        (!editingBudget || (b.id || b._id) !== budgetId)
    );

    if (duplicate) {
      showErrorToast(`A budget for "${data.category}" in ${data.month} already exists!`);
      return;
    }

    try {
      if (editingBudget) {
        await updateBudget(budgetId, {
          month: data.month,
          category: data.category,
          amount: formattedAmount,
        });
        showSuccessToast("Budget updated successfully!", "✏️");
        setEditingBudget(null);
      } else {
        await addBudget({
          month: data.month,
          category: data.category,
          amount: formattedAmount,
        });
        showSuccessToast("Budget added successfully!", "💰");
      }

      reset({
        month: data.month,
        category: "",
        amount: "",
      });
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save budget"
      );
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        {editingBudget ? "Edit Budget Limit" : "Set Budget Limit"}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
            Budget Month
          </label>
          <input
            type="month"
            {...register("month", {
              required: "Month is required",
            })}
            className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          />
          {errors.month && (
            <p className="text-red-500 text-xs mt-1">{errors.month.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
            Category
          </label>
          <select
            {...register("category", {
              required: "Category is required",
            })}
            className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          >
            <option value="" disabled>
              Select Category
            </option>
            <option value="Total">Total Budget (Overall limit)</option>
            {state.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
            Budget Amount ({state.currency || "INR"})
          </label>
          <input
            type="number"
            step="any"
            {...register("amount", {
              required: "Amount is required",
              min: {
                value: 1,
                message: "Amount must be greater than 0",
              },
            })}
            placeholder="e.g. 15000"
            className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-semibold"
          />
          {errors.amount && (
            <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>
          )}
        </div>

        <div className="flex gap-2.5 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex-1 rounded-xl p-2.5 text-white font-semibold text-sm transition-all shadow cursor-pointer ${
              isSubmitting
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
            }`}
          >
            {isSubmitting
              ? "Saving..."
              : editingBudget
              ? "Update Budget"
              : "Add Budget"}
          </button>

          {editingBudget && (
            <button
              type="button"
              onClick={() => {
                setEditingBudget(null);
                reset({
                  month: defaultMonth || new Date().toISOString().substring(0, 7),
                  category: "",
                  amount: "",
                });
              }}
              className="rounded-xl border border-gray-200 px-4 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BudgetForm;
