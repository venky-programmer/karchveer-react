import { useMemo } from "react";
import useDashboardData from "./useDashboardData";
import { useReportsContext } from "../context/ReportsContext";

const useCategoryExpenseReport = () => {
  const { transactions } = useDashboardData();

  const { startDate, endDate } = useReportsContext();

  return useMemo(() => {
    const categoryMap = {};

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    transactions.forEach((transaction) => {
      const transactionDate = new Date(transaction.date);

      if (
        transaction.type !== "expense" ||
        transactionDate < start ||
        transactionDate > end
      ) {
        return;
      }

      if (!categoryMap[transaction.category]) {
        categoryMap[transaction.category] = 0;
      }

      categoryMap[transaction.category] += Number(transaction.amount);
    });

    return Object.entries(categoryMap).map(([category, amount]) => ({
      category,
      amount,
    }));
  }, [transactions, startDate, endDate]);
};

export default useCategoryExpenseReport;
