import useFinancialInsights from "../../hooks/useFinancialInsights";

const FinancialInsights = () => {
  const {
    currency,
    income,
    expense,
    balance,
    averageExpense,
    highestCategory,
    savingsRate,
  } = useFinancialInsights();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const insights = [
    {
      label: "💰 Total Income",
      value: formatCurrency(income),
      color: "text-green-600",
    },
    {
      label: "💸 Total Expense",
      value: formatCurrency(expense),
      color: "text-red-600",
    },
    {
      label: "🏆 Highest Spending Category",
      value: highestCategory,
      color: "text-blue-600",
    },
    {
      label: "📊 Average Expense",
      value: formatCurrency(averageExpense),
      color: "text-purple-600",
    },
    {
      label: "💵 Savings Rate",
      value: `${savingsRate}%`,
      color: "text-indigo-600",
    },
    {
      label: "📈 Net Balance",
      value: formatCurrency(balance),
      color: balance >= 0 ? "text-green-600" : "text-red-600",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Financial Insights</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {insights.map((item) => (
          <div
            key={item.label}
            className="border rounded-lg p-4 hover:shadow-md transition min-w-0"
          >
            <p className="text-gray-500 text-xs sm:text-sm">{item.label}</p>

            <h3 className={`text-lg sm:text-xl font-bold mt-1.5 sm:mt-2 break-words ${item.color}`}>
              {item.value}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialInsights;
