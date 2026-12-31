import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";

const useDashboardData = () => {
  const { state } = useContext(AppContext);

  const dashboardData = useMemo(() => {
    const income = state.transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const expense = state.transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const balance = income - expense;

    const savings = balance > 0 ? balance : 0;

    return {
      transactions: state.transactions,
      categories: state.categories,
      currency: state.currency,
      theme: state.theme,

      income,
      expense,
      balance,
      savings,
    };
  }, [state]);

  return dashboardData;
};

export default useDashboardData;
