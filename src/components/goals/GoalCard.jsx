import { useState } from "react";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiCalendar,
  FiClock,
  FiTrendingUp,
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const GoalCard = ({
  goal,
  onEdit,
  onDelete,
  onAddFunds,
  formatCurrency,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  // Priority color styling
  const priorityBadge = {
    High: "bg-red-50 text-red-700 border-red-200",
    Medium: "bg-amber-50 text-amber-700 border-amber-200",
    Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
  }[goal.priority || "Medium"];

  // Progress Bar color styling based on percentage
  const getProgressColor = () => {
    if (goal.isCompleted) return "bg-gradient-to-r from-emerald-500 to-teal-500";
    if (goal.percentage >= 75) return "bg-gradient-to-r from-blue-500 to-indigo-600";
    if (goal.percentage >= 40) return "bg-gradient-to-r from-sky-400 to-blue-500";
    return "bg-gradient-to-r from-amber-400 to-orange-500";
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border flex flex-col justify-between overflow-hidden relative ${
        goal.isCompleted
          ? "border-emerald-200/80 ring-1 ring-emerald-200/50"
          : "border-gray-200/80"
      }`}
    >
      {/* Top Banner & Header */}
      <div className="p-4 sm:p-5 pb-4 space-y-4">
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Category Pill */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              goal.catMeta?.badgeBg || "bg-gray-100 text-gray-700 border-gray-200"
            }`}
          >
            <span>{goal.catMeta?.icon || "🎯"}</span>
            <span>{goal.catMeta?.label || goal.category}</span>
          </span>

          {/* Priority & Completion status pills */}
          <div className="flex items-center gap-1.5">
            {goal.isCompleted ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                <FiCheckCircle size={12} />
                <span>Achieved</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${priorityBadge}`}
              >
                {goal.priority || "Medium"} Priority
              </span>
            )}
          </div>
        </div>

        {/* Title & Notes */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1" title={goal.name}>
            {goal.name}
          </h3>
          {goal.notes && (
            <p className="text-xs text-gray-500 line-clamp-1 mt-0.5" title={goal.notes}>
              {goal.notes}
            </p>
          )}
        </div>

        {/* Amounts and Completion % */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
          <div className="min-w-0">
            <div className="text-xs font-medium text-gray-500">Saved</div>
            <div className="text-xl sm:text-2xl font-extrabold text-gray-900 break-words">
              {formatCurrency(goal.currentAmount)}
            </div>
          </div>
          <div className="text-right min-w-0">
            <div className="text-xs font-medium text-gray-500">Target</div>
            <div className="text-sm font-semibold text-gray-600">
              {formatCurrency(goal.targetAmount)}
            </div>
          </div>
        </div>

        {/* PROGRESS BAR & MILESTONES */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-gray-600 flex items-center gap-1">
              <span>Goal Completion</span>
            </span>
            <span
              className={`font-extrabold text-sm ${
                goal.isCompleted
                  ? "text-emerald-600"
                  : goal.percentage >= 75
                  ? "text-blue-600"
                  : "text-gray-800"
              }`}
            >
              {goal.percentage}%
            </span>
          </div>

          {/* Visual Progress Bar with gradient */}
          <div className="relative w-full bg-slate-100 rounded-full h-3.5 overflow-hidden shadow-inner p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${getProgressColor()}`}
              style={{ width: `${Math.min(100, Math.max(0, goal.percentage))}%` }}
            />
          </div>

          {/* Milestone markers: 25%, 50%, 75%, 100% */}
          <div className="flex justify-between text-[10px] text-gray-400 font-medium px-0.5">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </div>

        {/* ESTIMATED COMPLETION DATE & PACING WIDGET */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500 flex items-center gap-1.5 font-medium">
              <FiClock size={13} className="text-blue-600" />
              <span>Est. Completion:</span>
            </span>
            <span className="font-bold text-gray-800">
              {goal.estimatedCompletionDate}
            </span>
          </div>

          {/* Pace status pill */}
          <div className="flex items-center justify-between text-xs pt-0.5">
            <span className="text-gray-500 flex items-center gap-1.5 font-medium">
              <FiCalendar size={13} className="text-indigo-600" />
              <span>Target Deadline:</span>
            </span>
            <span className="text-gray-700 font-medium">
              {goal.formattedTargetDate}
            </span>
          </div>

          {/* Pacing indicator badge */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs border font-medium ${goal.paceBadgeClass}`}
            >
              {goal.paceStatus === "completed" ? (
                <FiCheckCircle size={12} />
              ) : goal.paceStatus === "behind" ? (
                <FiAlertCircle size={12} />
              ) : (
                <FiTrendingUp size={12} />
              )}
              <span>{goal.paceText}</span>
            </span>

            {/* Remaining amount */}
            <span className="text-xs text-gray-500">
              {goal.isCompleted ? (
                <span className="text-emerald-600 font-semibold">Fully Funded!</span>
              ) : (
                <span>
                  <strong>{formatCurrency(goal.remainingAmount)}</strong> left
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Expandable Details Toggle */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 font-medium py-1 transition-colors cursor-pointer"
        >
          <span>{showDetails ? "Hide breakdown & history" : "View breakdown & deposit log"}</span>
          {showDetails ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
        </button>

        {/* Collapsible Details Content */}
        {showDetails && (
          <div className="pt-2 border-t border-gray-100 text-xs space-y-3 animate-in fade-in duration-200">
            {/* Savings specs */}
            <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2.5 rounded-xl">
              <div>
                <span className="text-gray-400 block text-[11px]">Monthly Planned:</span>
                <span className="font-semibold text-gray-700">
                  {goal.monthlyContribution > 0
                    ? `${formatCurrency(goal.monthlyContribution)}/mo`
                    : "Not specified"}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block text-[11px]">Required Pace:</span>
                <span className="font-semibold text-gray-700">
                  {goal.requiredMonthlySavings > 0
                    ? `${formatCurrency(goal.requiredMonthlySavings)}/mo`
                    : "On schedule"}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block text-[11px]">Days Remaining:</span>
                <span className="font-semibold text-gray-700">
                  {goal.daysRemaining !== null
                    ? goal.daysRemaining > 0
                      ? `${goal.daysRemaining} days`
                      : "Deadline arrived"
                    : "No deadline"}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block text-[11px]">Start Date:</span>
                <span className="font-semibold text-gray-700">
                  {goal.startDate ? new Date(goal.startDate).toLocaleDateString() : "N/A"}
                </span>
              </div>
            </div>

            {/* Deposit History */}
            <div>
              <div className="font-semibold text-gray-700 mb-1 flex items-center justify-between">
                <span>Recent Deposits</span>
                <span className="text-[10px] text-gray-400">
                  {goal.history?.length || 0} deposits
                </span>
              </div>
              {goal.history && goal.history.length > 0 ? (
                <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1">
                  {goal.history.slice(0, 5).map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center justify-between py-1 px-2 bg-slate-50 rounded-lg text-[11px]"
                    >
                      <div>
                        <span className="font-semibold text-gray-800">
                          +{formatCurrency(h.amount)}
                        </span>
                        <span className="text-gray-400 ml-1.5">{h.note}</span>
                      </div>
                      <span className="text-gray-400">{h.date}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-2 text-gray-400 text-[11px]">
                  No deposit history logged yet. Use "+ Add Funds" to add one!
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card Action Buttons (Footer) */}
      <div className="bg-slate-50/80 px-4 sm:px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-2">
        {/* Quick Add Funds button */}
        <button
          type="button"
          onClick={() => onAddFunds(goal)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
        >
          <FiPlus size={14} />
          <span>Add Funds</span>
        </button>

        {/* Edit button */}
        <button
          type="button"
          onClick={() => onEdit(goal)}
          className="p-2 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-white border border-transparent hover:border-gray-200 transition-all cursor-pointer"
          title="Edit Goal"
          aria-label="Edit Goal"
        >
          <FiEdit2 size={15} />
        </button>

        {/* Delete button */}
        <button
          type="button"
          onClick={() => onDelete(goal)}
          className="p-2 rounded-xl text-gray-600 hover:text-red-600 hover:bg-white border border-transparent hover:border-gray-200 transition-all cursor-pointer"
          title="Delete Goal"
          aria-label="Delete Goal"
        >
          <FiTrash2 size={15} />
        </button>
      </div>
    </div>
  );
};

export default GoalCard;
