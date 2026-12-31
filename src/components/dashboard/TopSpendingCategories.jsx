import useTopSpendingCategories from "../../hooks/useTopSpendingCategories";
import useDashboardData from "../../hooks/useDashboardData";

const TopSpendingCategories = () => {
  const categories = useTopSpendingCategories();
  const { currency } = useDashboardData();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  if (categories.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Top Spending Categories</h2>

        <p className="text-gray-500 text-center py-10 sm:py-12 text-sm">
          No expense transactions found.
        </p>
      </div>
    );
  }

  const highestAmount = categories[0].amount;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Top Spending Categories</h2>

      <div className="space-y-4 sm:space-y-5">
        {categories.map((item, index) => {
          const percentage = (item.amount / highestAmount) * 100;

          return (
            <div key={item.category}>
              <div className="flex justify-between gap-2 mb-1.5 sm:mb-2 text-sm sm:text-base">
                <span className="font-medium truncate">
                  {index + 1}. {item.category}
                </span>

                <span className="font-semibold shrink-0">
                  {formatCurrency(item.amount)}
                </span>
              </div>

              <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-red-500 transition-all duration-700"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopSpendingCategories;
