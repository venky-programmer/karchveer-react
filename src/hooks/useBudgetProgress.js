import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import useDashboardData from "./useDashboardData";

const DEFAULT_BUDGET = 50000;

const useBudgetProgress = () => {
  const { state } = useContext(AppContext);
  const { transactions, currency } = useDashboardData();

  return useMemo(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const monthKey = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;

    // Find the monthly budget for category "Total"
    const currentMonthlyBudgets = state.budgets.filter((b) => b.month === monthKey);
    const totalBudgetObj = currentMonthlyBudgets.find((b) => b.category === "Total");
    const categoryBudgetsSum = currentMonthlyBudgets
      .filter((b) => b.category !== "Total")
      .reduce((sum, b) => sum + Number(b.amount), 0);

    const activeBudget = totalBudgetObj
      ? Number(totalBudgetObj.amount)
      : categoryBudgetsSum > 0
      ? categoryBudgetsSum
      : DEFAULT_BUDGET;

    const monthlyExpense = transactions
      .filter((transaction) => {
        if (transaction.type !== "expense") return false;

        const date = new Date(transaction.date);

        return (
          date.getMonth() === currentMonth && date.getFullYear() === currentYear
        );
      })
      .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const percentage = activeBudget > 0 ? Math.min((monthlyExpense / activeBudget) * 100, 100) : 0;

    const remaining = activeBudget - monthlyExpense;

    return {
      budget: activeBudget,
      expense: monthlyExpense,
      remaining,
      percentage,
      currency,
    };
  }, [transactions, currency, state.budgets]);
};

export default useBudgetProgress;
