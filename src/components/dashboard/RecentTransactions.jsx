import useRecentTransactions from "../../hooks/useRecentTransactions";

const RecentTransactions = () => {
  const transactions = useRecentTransactions();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-h-[220px] flex items-center justify-center min-w-0">
        <p className="text-gray-500 text-sm">No recent transactions.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <div className="flex justify-between items-center gap-2 mb-4 sm:mb-5">
        <h2 className="text-lg sm:text-xl font-semibold">Recent Transactions</h2>

        <span className="text-xs sm:text-sm text-gray-500 shrink-0">
          Last {transactions.length}
        </span>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-start sm:items-center justify-between gap-3 border-b pb-3 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-sm sm:text-base truncate">
                {transaction.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 truncate">
                {transaction.category} •{" "}
                {new Date(transaction.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>

            <div
              className={`font-bold text-sm sm:text-base shrink-0 whitespace-nowrap ${
                transaction.type === "income"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"}{" "}
              {formatCurrency(transaction.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;
