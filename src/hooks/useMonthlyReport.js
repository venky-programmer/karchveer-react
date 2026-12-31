import { useMemo } from "react";
import useDashboardData from "./useDashboardData";
import { useReportsContext } from "../context/ReportsContext";

const monthNames = [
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

const useMonthlyReport = () => {
  const { transactions } = useDashboardData();

  const { startDate, endDate } = useReportsContext();

  return useMemo(() => {
    const monthlyData = {};

    monthNames.forEach((month) => {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0,
      };
    });

    const start = new Date(startDate);
    const end = new Date(endDate);

    end.setHours(23, 59, 59, 999);

    transactions.forEach((transaction) => {
      const transactionDate = new Date(transaction.date);

      if (transactionDate < start || transactionDate > end) return;

      const month = monthNames[transactionDate.getMonth()];

      if (transaction.type === "income") {
        monthlyData[month].income += Number(transaction.amount);
      } else {
        monthlyData[month].expense += Number(transaction.amount);
      }
    });

    return Object.values(monthlyData);
  }, [transactions, startDate, endDate]);
};

export default useMonthlyReport;
