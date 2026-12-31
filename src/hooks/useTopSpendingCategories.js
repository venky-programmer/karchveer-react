import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useTopSpendingCategories = (limit = 5) => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    const categoryTotals = {};

    transactions.forEach((transaction) => {
      if (transaction.type !== "expense") return;

      categoryTotals[transaction.category] =
        (categoryTotals[transaction.category] || 0) +
        Number(transaction.amount);
    });

    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, limit);
  }, [transactions, limit]);
};

export default useTopSpendingCategories;
