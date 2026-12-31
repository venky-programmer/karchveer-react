import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const useMonthlyChartData = () => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    const monthlyData = MONTHS.map((month) => ({
      month,
      income: 0,
      expense: 0,
    }));

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthIndex = date.getMonth();

      if (transaction.type === "income") {
        monthlyData[monthIndex].income += Number(transaction.amount);
      } else {
        monthlyData[monthIndex].expense += Number(transaction.amount);
      }
    });

    return monthlyData;
  }, [transactions]);
};

export default useMonthlyChartData;
