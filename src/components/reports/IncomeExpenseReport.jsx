import useIncomeExpenseReport from "../../hooks/useIncomeExpenseReport";

const IncomeExpenseReport = () => {
  const {
    currency,
    totalIncome,
    totalExpense,
    savings,
    savingsRate,
    expenseRatio,
  } = useIncomeExpenseReport();

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);

  const cards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
      color: "text-green-600",
    },
    {
      title: "Total Expense",
      value: formatCurrency(totalExpense),
      color: "text-red-600",
    },
    {
      title: "Savings",
      value: formatCurrency(savings),
      color: savings >= 0 ? "text-blue-600" : "text-red-600",
    },
    {
      title: "Savings Rate",
      value: `${savingsRate.toFixed(2)}%`,
      color: "text-indigo-600",
    },
    {
      title: "Expense Ratio",
      value: `${expenseRatio.toFixed(2)}%`,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Income vs Expense Analysis</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
        {cards.map((card) => (
          <div key={card.title} className="border rounded-xl p-4 sm:p-5 min-w-0">
            <p className="text-xs sm:text-sm text-gray-500">{card.title}</p>

            <h3 className={`text-xl sm:text-2xl font-bold mt-2 sm:mt-3 break-words ${card.color}`}>
              {card.value}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IncomeExpenseReport;
