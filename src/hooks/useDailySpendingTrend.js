import { useMemo } from "react";
import useDashboardData from "./useDashboardData";
import { useReportsContext } from "../context/ReportsContext";

const useDailySpendingTrend = () => {
  const { transactions } = useDashboardData();
  const { startDate, endDate } = useReportsContext();

  return useMemo(() => {
    const spendingMap = {};

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    transactions.forEach((transaction) => {
      if (transaction.type !== "expense") return;

      const transactionDate = new Date(transaction.date);

      if (transactionDate < start || transactionDate > end) return;

      const date = transaction.date;

      if (!spendingMap[date]) {
        spendingMap[date] = 0;
      }

      spendingMap[date] += Number(transaction.amount);
    });

    return Object.entries(spendingMap)
      .map(([date, amount]) => ({
        date,
        amount,
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [transactions, startDate, endDate]);
};

export default useDailySpendingTrend;
