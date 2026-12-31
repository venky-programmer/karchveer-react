import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useSavingsTrendData = () => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    let runningBalance = 0;

    return sortedTransactions.map((transaction) => {
      const amount = Number(transaction.amount);

      if (transaction.type === "income") {
        runningBalance += amount;
      } else {
        runningBalance -= amount;
      }

      return {
        date: new Date(transaction.date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
        }),
        balance: runningBalance,
      };
    });
  }, [transactions]);
};

export default useSavingsTrendData;
