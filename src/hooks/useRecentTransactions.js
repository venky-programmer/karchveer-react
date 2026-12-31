import { useMemo } from "react";
import useDashboardData from "./useDashboardData";

const useRecentTransactions = (limit = 5) => {
  const { transactions } = useDashboardData();

  return useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  }, [transactions, limit]);
};

export default useRecentTransactions;
