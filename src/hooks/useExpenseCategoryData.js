import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useExpenseCategoryData = () => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    const categoryTotals = {};

    transactions.forEach((transaction) => {
      if (transaction.type !== "expense") return;

      const category = transaction.category;

      categoryTotals[category] =
        (categoryTotals[category] || 0) + Number(transaction.amount);
    });

    return Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value,
    }));
  }, [transactions]);
};

export default useExpenseCategoryData;
