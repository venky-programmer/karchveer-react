import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useMonthlyComparison = () => {
  const { transactions, currency } = useDashboardData();

  return useMemo(() => {
    const now = new Date();

    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let previousMonth = currentMonth - 1;
    let previousYear = currentYear;

    if (previousMonth < 0) {
      previousMonth = 11;
      previousYear--;
    }

    const currentExpense = transactions
      .filter((transaction) => {
        if (transaction.type !== "expense") return false;

        const date = new Date(transaction.date);

        return (
          date.getMonth() === currentMonth && date.getFullYear() === currentYear
        );
      })
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

    const previousExpense = transactions
      .filter((transaction) => {
        if (transaction.type !== "expense") return false;

        const date = new Date(transaction.date);

        return (
          date.getMonth() === previousMonth &&
          date.getFullYear() === previousYear
        );
      })
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

    const difference = currentExpense - previousExpense;

    const percentage =
      previousExpense === 0
        ? 100
        : Math.abs((difference / previousExpense) * 100);

    return {
      currency,
      currentExpense,
      previousExpense,
      difference,
      percentage,
    };
  }, [transactions, currency]);
};

export default useMonthlyComparison;
