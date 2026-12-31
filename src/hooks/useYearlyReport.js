import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useYearlyReport = () => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    const yearlyMap = {};

    transactions.forEach((transaction) => {
      const year = new Date(transaction.date).getFullYear();

      if (!yearlyMap[year]) {
        yearlyMap[year] = {
          year,
          income: 0,
          expense: 0,
        };
      }

      if (transaction.type === "income") {
        yearlyMap[year].income += Number(transaction.amount);
      } else {
        yearlyMap[year].expense += Number(transaction.amount);
      }
    });

    return Object.values(yearlyMap).sort((a, b) => a.year - b.year);
  }, [transactions]);
};

export default useYearlyReport;
