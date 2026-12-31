import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { ACTIONS } from "../../constants/actionTypes";
import { showSuccessToast, showErrorToast } from "../../utils/toast";
import { FiDollarSign, FiCalendar, FiFileText, FiX, FiCheckCircle } from "react-icons/fi";

const QUICK_AMOUNTS = [1000, 5000, 10000, 25000, 50000];

const GoalDepositDialog = ({ goal, onClose, formatCurrency }) => {
  const { addGoalContribution } = useContext(AppContext);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);

  const currentAmt = Number(goal.currentAmount) || 0;
  const targetAmt = Number(goal.targetAmount) || 0;
  const depositAmt = Number(amount) || 0;
  const projectedAmt = currentAmt + depositAmt;
  const projectedPercentage = targetAmt > 0 ? Math.min(100, Math.round((projectedAmt / targetAmt) * 100)) : 0;
  const willComplete = projectedAmt >= targetAmt && currentAmt < targetAmt;

  const handleQuickAdd = (val) => {
    setAmount((prev) => {
      const current = Number(prev) || 0;
      return String(current + val);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!depositAmt || depositAmt <= 0) {
      showErrorToast("Please enter a valid deposit amount greater than 0");
      return;
    }

    const goalId = goal.id || goal._id;

    try {
      await addGoalContribution(goalId, {
        amount: depositAmt,
        note: note.trim() || "Savings deposit",
        date: date || new Date().toISOString().split("T")[0],
      });

      if (willComplete) {
        showSuccessToast(`🎉 CONGRATULATIONS! You have fully achieved "${goal.name}"!`, "🏆");
      } else {
        showSuccessToast(`Added ${formatCurrency(depositAmt)} towards "${goal.name}"!`, "💰");
      }

      onClose();
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to add deposit"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[92vh] flex flex-col overflow-hidden border border-gray-100 my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between shrink-0">
          <div className="min-w-0 pr-2">
            <div className="text-xs font-medium uppercase tracking-wider text-blue-100 flex items-center gap-1.5">
              <span>{goal.catMeta?.icon || "🎯"}</span>
              <span>{goal.category}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mt-0.5 truncate">{goal.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all shrink-0 cursor-pointer"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Content & Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          {/* Current vs Projected preview card */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
              <span>Current Progress</span>
              <span className="font-semibold text-gray-700">
                {goal.percentage}% →{" "}
                <span className={willComplete ? "text-emerald-600 font-bold" : "text-blue-600 font-bold"}>
                  {projectedPercentage}%
                </span>
              </span>
            </div>

            {/* Progress Bar preview */}
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mt-1 mb-2">
              <div
                className={`h-full transition-all duration-300 ${
                  willComplete ? "bg-emerald-500" : "bg-gradient-to-r from-blue-500 to-indigo-600"
                }`}
                style={{ width: `${Math.min(100, projectedPercentage)}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>
                Saved: <strong>{formatCurrency(projectedAmt)}</strong>
              </span>
              <span>
                Target: <strong>{formatCurrency(targetAmt)}</strong>
              </span>
            </div>

            {willComplete && (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-100/70 py-1.5 px-3 rounded-lg">
                <FiCheckCircle className="shrink-0" />
                <span>This deposit will complete your goal target!</span>
              </div>
            )}
          </div>

          {/* Quick presets */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Quick Add Amount
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {QUICK_AMOUNTS.map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => handleQuickAdd(val)}
                  className="py-1.5 px-1 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 transition-all text-center cursor-pointer"
                >
                  +{val >= 1000 ? `${val / 1000}k` : val}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount Input */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
              Deposit Amount (₹) *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <FiDollarSign />
              </div>
              <input
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter deposit amount"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
              />
            </div>
          </div>

          {/* Note Input */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
              Deposit Note / Source
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <FiFileText />
              </div>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Monthly SIP, Festival Bonus, Tax refund"
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
              />
            </div>
          </div>

          {/* Date Input */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
              Deposit Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <FiCalendar />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 cursor-pointer"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-100 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              Confirm Deposit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const GoalDepositModal = ({ isOpen, goal, onClose, formatCurrency }) => {
  if (!isOpen || !goal) return null;

  return (
    <GoalDepositDialog
      key={`${goal.id}-${isOpen}`}
      goal={goal}
      onClose={onClose}
      formatCurrency={formatCurrency}
    />
  );
};

export default GoalDepositModal;
