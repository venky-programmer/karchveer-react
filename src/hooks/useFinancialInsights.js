import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useFinancialInsights = () => {
  const { transactions, income, expense, balance, currency } =
    useDashboardData();

  return useMemo(() => {
    const expenseTransactions = transactions.filter(
      (transaction) => transaction.type === "expense",
    );

    const averageExpense =
      expenseTransactions.length === 0
        ? 0
        : expense / expenseTransactions.length;

    const categoryTotals = {};

    expenseTransactions.forEach((transaction) => {
      categoryTotals[transaction.category] =
        (categoryTotals[transaction.category] || 0) +
        Number(transaction.amount);
    });

    let highestCategory = "-";
    let highestAmount = 0;

    Object.entries(categoryTotals).forEach(([category, amount]) => {
      if (amount > highestAmount) {
        highestCategory = category;
        highestAmount = amount;
      }
    });

    const savingsRate =
      income === 0 ? 0 : ((balance / income) * 100).toFixed(2);

    return {
      currency,
      income,
      expense,
      balance,
      averageExpense,
      highestCategory,
      highestAmount,
      savingsRate,
    };
  }, [transactions, income, expense, balance, currency]);
};

export default useFinancialInsights;
