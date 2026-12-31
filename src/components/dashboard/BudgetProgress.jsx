import useBudgetProgress from "../../hooks/useBudgetProgress";

const BudgetProgress = () => {
  const { budget, expense, remaining, percentage, currency } =
    useBudgetProgress();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const getStatus = () => {
    if (percentage >= 100) {
      return {
        text: "Over Budget",
        color: "bg-red-500",
        message: "⚠️ You have exceeded your monthly budget.",
      };
    }

    if (percentage >= 80) {
      return {
        text: "Near Limit",
        color: "bg-yellow-500",
        message: "⚠️ You are close to your budget limit.",
      };
    }

    return {
      text: "On Track",
      color: "bg-green-500",
      message: "✅ You are within your monthly budget.",
    };
  };

  const status = getStatus();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Budget Progress</h2>

      <div className="space-y-4">
        <div>
          <p className="text-gray-500 text-sm">Monthly Budget</p>

          <h3 className="text-2xl sm:text-3xl font-bold break-words">{formatCurrency(budget)}</h3>
        </div>

        <div>
          <div className="flex justify-between mb-2 text-sm">
            <span>Spent</span>
            <span>{percentage.toFixed(0)}%</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className={`${status.color} h-4 transition-all duration-500`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <p>
            <strong>Expenses:</strong> {formatCurrency(expense)}
          </p>

          <p>
            <strong>Remaining:</strong> {formatCurrency(remaining)}
          </p>

          <p className="font-medium">{status.message}</p>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;
