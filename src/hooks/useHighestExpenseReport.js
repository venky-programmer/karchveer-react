import { useMemo } from "react";
import useDashboardData from "./useDashboardData";
import { useReportsContext } from "../context/ReportsContext";

const useHighestExpenseReport = () => {
  const { transactions } = useDashboardData();
  const { startDate, endDate } = useReportsContext();

  return useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    end.setHours(23, 59, 59, 999);

    return transactions
      .filter((transaction) => {
        const transactionDate = new Date(transaction.date);

        return (
          transaction.type === "expense" &&
          transactionDate >= start &&
          transactionDate <= end
        );
      })
      .sort((a, b) => Number(b.amount) - Number(a.amount))
      .slice(0, 10);
  }, [transactions, startDate, endDate]);
};

export default useHighestExpenseReport;
