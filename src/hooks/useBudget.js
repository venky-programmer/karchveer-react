import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";

const useBudget = (selectedMonth) => {
  const { state } = useContext(AppContext);
  const { budgets, transactions, categories, currency } = state;

  return useMemo(() => {
    // 1. Filter budgets for selected month (format YYYY-MM)
    const monthlyBudgets = budgets.filter((b) => b.month === selectedMonth);

    // 2. Find Total Budget (either category "Total" budget or sum of category-wise budgets)
    const totalBudgetObj = monthlyBudgets.find((b) => b.category === "Total");
    const categoryBudgetsSum = monthlyBudgets
      .filter((b) => b.category !== "Total")
      .reduce((sum, b) => sum + Number(b.amount), 0);

    const totalBudget = totalBudgetObj
      ? Number(totalBudgetObj.amount)
      : categoryBudgetsSum > 0
      ? categoryBudgetsSum
      : 50000; // fallback default budget

    // 3. Transactions in the selected month
    const [yearStr, monthStr] = selectedMonth.split("-");
    const selYear = parseInt(yearStr, 10);
    const selMonth = parseInt(monthStr, 10) - 1; // 0-indexed month

    const monthlyTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date.getFullYear() === selYear && date.getMonth() === selMonth;
    });

    // 4. Calculate actual expenses by category
    const actualExpenseByCategory = {};
    categories.forEach((cat) => {
      actualExpenseByCategory[cat] = 0;
    });

    let totalExpense = 0;
    let totalIncome = 0;

    monthlyTransactions.forEach((t) => {
      const amt = Number(t.amount);
      if (t.type === "expense") {
        totalExpense += amt;
        actualExpenseByCategory[t.category] =
          (actualExpenseByCategory[t.category] || 0) + amt;
      } else if (t.type === "income") {
        totalIncome += amt;
      }
    });

    // 5. Construct comparison list
    // Include all categories that have a budget set, plus others that have expenses
    const trackingList = [];

    // First handle the "Total" budget if it exists, or just the global summary
    const totalSpentPercentage = totalBudget > 0 ? (totalExpense / totalBudget) * 100 : 0;
    const totalRemaining = totalBudget - totalExpense;
    let totalStatus = "On Track";
    if (totalSpentPercentage >= 100) {
      totalStatus = "Over Budget";
    } else if (totalSpentPercentage >= 80) {
      totalStatus = "Near Limit";
    }

    const totalItem = {
      category: "Total",
      budget: totalBudget,
      actual: totalExpense,
      remaining: totalRemaining,
      percentage: totalSpentPercentage,
      status: totalStatus,
    };

    // Category-wise list
    categories.forEach((category) => {
      const budgetObj = monthlyBudgets.find((b) => b.category === category);
      const budgetAmt = budgetObj ? Number(budgetObj.amount) : 0;
      const actualAmt = actualExpenseByCategory[category] || 0;

      // Only display category in tracking if budget is set (>0) or expenses exist (>0)
      if (budgetAmt > 0 || actualAmt > 0) {
        const remaining = budgetAmt - actualAmt;
        const percentage = budgetAmt > 0 ? (actualAmt / budgetAmt) * 100 : 0;
        let status = "On Track";
        if (budgetAmt > 0) {
          if (percentage >= 100) {
            status = "Over Budget";
          } else if (percentage >= 80) {
            status = "Near Limit";
          }
        } else {
          // If expense exists but no budget set
          status = "No Budget Set";
        }

        trackingList.push({
          id: budgetObj?.id || category,
          category,
          budget: budgetAmt,
          actual: actualAmt,
          remaining,
          percentage,
          status,
        });
      }
    });

    // 6. Over-budget alerts
    const alerts = [];
    if (totalItem.status === "Over Budget") {
      alerts.push({
        type: "danger",
        message: `⚠️ Total spending has exceeded the monthly budget by ${new Intl.NumberFormat(
          "en-IN",
          { style: "currency", currency }
        ).format(Math.abs(totalItem.remaining))}.`,
      });
    } else if (totalItem.status === "Near Limit") {
      alerts.push({
        type: "warning",
        message: `⚠️ Total spending is near the monthly limit (${totalItem.percentage.toFixed(
          0
        )}% spent).`,
      });
    }

    trackingList.forEach((item) => {
      if (item.category !== "Total") {
        if (item.status === "Over Budget") {
          alerts.push({
            type: "danger",
            message: `⚠️ Category "${
              item.category
            }" is over budget by ${new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency,
            }).format(Math.abs(item.remaining))}.`,
          });
        } else if (item.status === "Near Limit") {
          alerts.push({
            type: "warning",
            message: `⚠️ Category "${
              item.category
            }" is near its budget limit (${item.percentage.toFixed(0)}% spent).`,
          });
        }
      }
    });

    // 7. Savings Goal Progress
    const expectedSavings = totalIncome - (totalBudgetObj ? Number(totalBudgetObj.amount) : categoryBudgetsSum);
    const actualSavings = totalIncome - totalExpense;
    let savingsPercentage = 0;
    if (expectedSavings > 0) {
      savingsPercentage = Math.max(0, Math.min((actualSavings / expectedSavings) * 100, 100));
    } else if (expectedSavings <= 0 && actualSavings > 0) {
      savingsPercentage = 100;
    }

    // 8. Budget Trends (Last 6 Months)
    const trends = [];
    const tempDate = new Date(selYear, selMonth, 1);
    for (let i = 5; i >= 0; i--) {
      const d = new Date(tempDate.getFullYear(), tempDate.getMonth() - i, 1);
      const mYear = d.getFullYear();
      const mMonth = d.getMonth();
      const monthKey = `${mYear}-${String(mMonth + 1).padStart(2, "0")}`;

      // Calculate budget for monthKey
      const mBudgets = budgets.filter((b) => b.month === monthKey);
      const mTotalBudgetObj = mBudgets.find((b) => b.category === "Total");
      const mCategoryBudgetsSum = mBudgets
        .filter((b) => b.category !== "Total")
        .reduce((sum, b) => sum + Number(b.amount), 0);

      const mBudget = mTotalBudgetObj
        ? Number(mTotalBudgetObj.amount)
        : mCategoryBudgetsSum > 0
        ? mCategoryBudgetsSum
        : 0; // if no budget set at all, we show 0 in trend

      // Calculate actual expense for monthKey
      const mActual = transactions
        .filter((t) => {
          if (t.type !== "expense") return false;
          const tDate = new Date(t.date);
          return tDate.getFullYear() === mYear && tDate.getMonth() === mMonth;
        })
        .reduce((sum, t) => sum + Number(t.amount), 0);

      trends.push({
        month: d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" }),
        monthKey,
        Budget: mBudget,
        Spent: mActual,
      });
    }

    // 9. Forecasting Remaining Budget
    const today = new Date();
    let currentDay = today.getDate();
    let totalDays = new Date(selYear, selMonth + 1, 0).getDate();

    const isCurrentMonth =
      today.getFullYear() === selYear && today.getMonth() === selMonth;

    let forecastedExpense = totalExpense;
    let dailyAverage = 0;

    if (isCurrentMonth) {
      dailyAverage = totalExpense / currentDay;
      forecastedExpense = dailyAverage * totalDays;
    } else if (today.getTime() < new Date(selYear, selMonth, 1).getTime()) {
      // Future month
      dailyAverage = 0;
      forecastedExpense = 0;
    } else {
      // Past month
      dailyAverage = totalExpense / totalDays;
      forecastedExpense = totalExpense;
    }

    return {
      monthlyBudgets,
      totalBudget,
      totalExpense,
      totalIncome,
      remaining: totalRemaining,
      percentage: totalSpentPercentage,
      currency,
      trackingList,
      totalItem,
      alerts,
      expectedSavings,
      actualSavings,
      savingsPercentage,
      trends,
      forecast: {
        isCurrentMonth,
        currentDay,
        totalDays,
        dailyAverage,
        forecastedExpense,
        isOverBudget: forecastedExpense > totalBudget,
        diff: forecastedExpense - totalBudget,
      },
    };
  }, [budgets, transactions, categories, currency, selectedMonth]);
};

export default useBudget;
