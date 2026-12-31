import useMonthlyComparison from "../../hooks/useMonthlyComparison";

const MonthlyComparison = () => {
  const { currency, currentExpense, previousExpense, difference, percentage } =
    useMonthlyComparison();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const increased = difference > 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Monthly Comparison</h2>

      <div className="space-y-4 sm:space-y-5 text-sm sm:text-base">
        <div className="flex justify-between gap-2">
          <span>Current Month</span>

          <span className="font-bold shrink-0">{formatCurrency(currentExpense)}</span>
        </div>

        <div className="flex justify-between gap-2">
          <span>Previous Month</span>

          <span className="font-bold shrink-0">{formatCurrency(previousExpense)}</span>
        </div>

        <hr />

        {difference === 0 ? (
          <div className="text-blue-600 font-semibold">
            No change compared to last month.
          </div>
        ) : (
          <div
            className={`font-semibold ${
              increased ? "text-red-600" : "text-green-600"
            }`}
          >
            {increased ? "▲" : "▼"} {increased ? "Increased" : "Decreased"} by{" "}
            {formatCurrency(Math.abs(difference))}
            <br />({percentage.toFixed(1)}%)
          </div>
        )}
      </div>
    </div>
  );
};

export default MonthlyComparison;
