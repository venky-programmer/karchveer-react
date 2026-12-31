import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useReportSummary = (startDate, endDate) => {
  const { transactions, currency } = useDashboardData();

  return useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Include the entire end day
    end.setHours(23, 59, 59, 999);

    const filteredTransactions = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);

      return transactionDate >= start && transactionDate <= end;
    });

    const totalIncome = filteredTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

    const totalExpense = filteredTransactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

    return {
      currency,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      totalTransactions: filteredTransactions.length,
    };
  }, [transactions, startDate, endDate, currency]);
};

export default useReportSummary;
