import useHighestExpenseReport from "../../hooks/useHighestExpenseReport";

const HighestExpenseReport = () => {
  const expenses = useHighestExpenseReport();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Highest Expense Report</h2>

      {expenses.length === 0 ? (
        <p className="text-gray-500 text-center py-8 text-sm">
          No expense transactions found.
        </p>
      ) : (
        <>
          {/* Mobile card list */}
          <div className="sm:hidden space-y-3">
            {expenses.map((expense, index) => (
              <div
                key={expense.id}
                className="border border-gray-100 rounded-xl p-3.5 bg-slate-50/60 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-400">#{index + 1}</span>
                    <h3 className="font-semibold text-gray-800 text-sm truncate">
                      {expense.title}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {expense.category} •{" "}
                    {new Date(expense.date).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <span className="font-bold text-sm text-red-600 shrink-0 whitespace-nowrap">
                  ₹{Number(expense.amount).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          {/* Tablet / Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 text-left whitespace-nowrap">Rank</th>
                  <th className="p-3 text-left whitespace-nowrap">Title</th>
                  <th className="p-3 text-left whitespace-nowrap">Category</th>
                  <th className="p-3 text-right whitespace-nowrap">Amount</th>
                  <th className="p-3 text-left whitespace-nowrap">Date</th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((expense, index) => (
                  <tr key={expense.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-semibold whitespace-nowrap">#{index + 1}</td>

                    <td className="p-3">{expense.title}</td>

                    <td className="p-3 whitespace-nowrap">{expense.category}</td>

                    <td className="p-3 text-right font-semibold text-red-600 whitespace-nowrap">
                      ₹{Number(expense.amount).toLocaleString("en-IN")}
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default HighestExpenseReport;
