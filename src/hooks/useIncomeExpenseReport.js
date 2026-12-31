import { useMemo } from "react";
import useDashboardData from "./useDashboardData";
import { useReportsContext } from "../context/ReportsContext";

const useIncomeExpenseReport = () => {
  const { transactions, currency } = useDashboardData();

  const { startDate, endDate } = useReportsContext();

  return useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    end.setHours(23, 59, 59, 999);

    const filteredTransactions = transactions.filter((transaction) => {
      const date = new Date(transaction.date);

      return date >= start && date <= end;
    });

    const totalIncome = filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpense = filteredTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const savings = totalIncome - totalExpense;

    const savingsRate = totalIncome === 0 ? 0 : (savings / totalIncome) * 100;

    const expenseRatio =
      totalIncome === 0 ? 0 : (totalExpense / totalIncome) * 100;

    return {
      currency,
      totalIncome,
      totalExpense,
      savings,
      savingsRate,
      expenseRatio,
    };
  }, [transactions, startDate, endDate, currency]);
};

export default useIncomeExpenseReport;
