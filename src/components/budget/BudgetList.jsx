import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { showSuccessToast, showErrorToast } from "../../utils/toast";
import ConfirmationModal from "../common/ConfirmationModal";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const BudgetList = ({ monthlyBudgets, onEdit, currency }) => {
  const { deleteBudget } = useContext(AppContext);
  const [deleteId, setDeleteId] = useState(null);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (deleteId) {
      try {
        await deleteBudget(deleteId);
        showSuccessToast("Budget limit deleted successfully!", "🗑️");
      } catch (err) {
        showErrorToast(err.message || "Failed to delete budget limit");
      } finally {
        setDeleteId(null);
      }
    }
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 min-w-0">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Configured Limits</h3>

      {monthlyBudgets.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">
          No budget limits set for this month. Use the form to add one!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-semibold">
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 text-right font-semibold">Limit Amount</th>
                <th className="pb-3 text-center font-semibold w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Prioritize Total budget at the top */}
              {[
                ...monthlyBudgets.filter((b) => b.category === "Total"),
                ...monthlyBudgets.filter((b) => b.category !== "Total"),
              ].map((budget) => {
                const bId = budget.id || budget._id;
                return (
                  <tr
                    key={bId}
                    className={`border-b border-gray-50 hover:bg-slate-50/50 transition-all ${
                      budget.category === "Total"
                        ? "font-semibold bg-blue-50/20 text-blue-900"
                        : "text-gray-700"
                    }`}
                  >
                    <td className="py-3.5 pr-3">
                      {budget.category === "Total" ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-xs font-bold">
                          Total Budget
                        </span>
                      ) : (
                        budget.category
                      )}
                    </td>
                    <td className="py-3.5 text-right font-bold">
                      {formatCurrency(budget.amount)}
                    </td>
                    <td className="py-3.5 text-center">
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => onEdit(budget)}
                          className="p-1.5 rounded-lg text-yellow-500 hover:bg-yellow-50 hover:text-yellow-600 transition-all cursor-pointer"
                          title="Edit Budget"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(bId)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
                          title="Delete Budget"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmationModal
        isOpen={deleteId !== null}
        title="Delete Budget Limit"
        message="Are you sure you want to delete this budget limit? This action cannot be undone."
        onCancel={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default BudgetList;
