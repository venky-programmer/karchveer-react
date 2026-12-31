import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";

export const CATEGORY_META = {
  "Emergency Fund": {
    label: "Emergency Fund",
    icon: "🛡️",
    badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
    barColor: "from-amber-400 to-amber-600",
    chartColor: "#f59e0b",
  },
  "Vacation": {
    label: "Vacation Goal",
    icon: "✈️",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    barColor: "from-sky-400 to-sky-600",
    chartColor: "#0284c7",
  },
  "Car": {
    label: "Car Goal",
    icon: "🚗",
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
    barColor: "from-purple-400 to-purple-600",
    chartColor: "#8b5cf6",
  },
  "House": {
    label: "House Goal",
    icon: "🏠",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    barColor: "from-emerald-400 to-emerald-600",
    chartColor: "#10b981",
  },
  "Savings": {
    label: "Savings Goals",
    icon: "💰",
    badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    barColor: "from-indigo-400 to-indigo-600",
    chartColor: "#6366f1",
  },
  "Education": {
    label: "Education",
    icon: "🎓",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    barColor: "from-blue-400 to-blue-600",
    chartColor: "#3b82f6",
  },
  "Retirement": {
    label: "Retirement",
    icon: "🏖️",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    barColor: "from-teal-400 to-teal-600",
    chartColor: "#14b8a6",
  },
  "Other": {
    label: "Other Goal",
    icon: "🎯",
    badgeBg: "bg-slate-50 text-slate-700 border-slate-200",
    barColor: "from-slate-400 to-slate-600",
    chartColor: "#64748b",
  },
};

const useGoals = () => {
  const { state } = useContext(AppContext);

  return useMemo(() => {
    const goals = state.goals || [];
    const currency = state.currency || "INR";

    const formatCurrency = (amount) =>
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(amount || 0);

    const today = new Date();

    const processedGoals = goals.map((goal) => {
      const targetAmount = Math.max(0, Number(goal.targetAmount) || 0);
      const currentAmount = Math.max(0, Number(goal.currentAmount) || 0);
      const monthlyContribution = Math.max(0, Number(goal.monthlyContribution) || 0);
      const remainingAmount = Math.max(0, targetAmount - currentAmount);
      const isCompleted = targetAmount > 0 && currentAmount >= targetAmount;

      const exactPercentage =
        targetAmount > 0 ? Math.min(100, (currentAmount / targetAmount) * 100) : 0;
      const percentage = Math.round(exactPercentage);

      // Category styling metadata
      const catMeta = CATEGORY_META[goal.category] || CATEGORY_META["Other"];

      // Target Date calculations
      let daysRemaining = null;
      let targetMonthsRemaining = 1;
      let hasTargetDate = false;
      let formattedTargetDate = "No deadline";

      if (goal.targetDate) {
        hasTargetDate = true;
        const targetDateObj = new Date(goal.targetDate);
        formattedTargetDate = targetDateObj.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });

        const diffTime = targetDateObj.getTime() - today.getTime();
        daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        targetMonthsRemaining = Math.max(1, Math.ceil(daysRemaining / 30.44));
      }

      // Required monthly contribution to meet target deadline
      const requiredMonthlySavings =
        remainingAmount > 0 && hasTargetDate
          ? Math.ceil(remainingAmount / targetMonthsRemaining)
          : 0;

      // Estimated completion date & pacing
      let estimatedCompletionDate;
      let monthsNeeded;
      let paceStatus;
      let paceText;
      let paceBadgeClass;

      if (isCompleted) {
        paceStatus = "completed";
        paceText = "Goal Completed! 🎉";
        paceBadgeClass = "bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold";
        estimatedCompletionDate = "Completed";
        monthsNeeded = 0;
      } else if (monthlyContribution > 0) {
        monthsNeeded = Math.ceil(remainingAmount / monthlyContribution);

        const estDate = new Date(today);
        estDate.setMonth(estDate.getMonth() + monthsNeeded);
        estimatedCompletionDate = estDate.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        });

        if (hasTargetDate) {
          if (monthsNeeded < targetMonthsRemaining) {
            const diff = targetMonthsRemaining - monthsNeeded;
            paceStatus = "ahead";
            paceText = `Ahead by ${diff} ${diff === 1 ? "month" : "months"}`;
            paceBadgeClass = "bg-blue-50 text-blue-700 border-blue-200";
          } else if (monthsNeeded === targetMonthsRemaining) {
            paceStatus = "on_track";
            paceText = "On Track";
            paceBadgeClass = "bg-emerald-50 text-emerald-700 border-emerald-200";
          } else {
            const diff = monthsNeeded - targetMonthsRemaining;
            paceStatus = "behind";
            paceText = `Behind by ${diff} ${diff === 1 ? "mo" : "months"} (Need ${formatCurrency(requiredMonthlySavings)}/mo)`;
            paceBadgeClass = "bg-amber-50 text-amber-800 border-amber-200";
          }
        } else {
          paceStatus = "on_track";
          paceText = `Est. ${monthsNeeded} ${monthsNeeded === 1 ? "month" : "months"} left`;
          paceBadgeClass = "bg-indigo-50 text-indigo-700 border-indigo-200";
        }
      } else if (hasTargetDate && requiredMonthlySavings > 0) {
        paceStatus = "needs_plan";
        paceText = `Needs ${formatCurrency(requiredMonthlySavings)}/mo`;
        paceBadgeClass = "bg-purple-50 text-purple-700 border-purple-200";
        estimatedCompletionDate = `Target: ${formattedTargetDate}`;
        monthsNeeded = null;
      } else {
        paceStatus = "needs_plan";
        paceText = "Plan contribution";
        paceBadgeClass = "bg-gray-100 text-gray-700 border-gray-200";
        estimatedCompletionDate = "Set Monthly Savings";
        monthsNeeded = null;
      }

      return {
        ...goal,
        targetAmount,
        currentAmount,
        monthlyContribution,
        remainingAmount,
        percentage,
        exactPercentage,
        isCompleted,
        catMeta,
        hasTargetDate,
        formattedTargetDate,
        daysRemaining,
        targetMonthsRemaining,
        requiredMonthlySavings,
        monthsNeeded,
        estimatedCompletionDate,
        paceStatus,
        paceText,
        paceBadgeClass,
      };
    });

    // Portfolio Summaries
    const totalGoals = processedGoals.length;
    const completedGoals = processedGoals.filter((g) => g.isCompleted).length;
    const activeGoals = totalGoals - completedGoals;
    const totalTarget = processedGoals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalSaved = processedGoals.reduce((sum, g) => sum + g.currentAmount, 0);
    const totalRemaining = Math.max(0, totalTarget - totalSaved);
    const overallPercentage =
      totalTarget > 0 ? Math.min(100, Math.round((totalSaved / totalTarget) * 100)) : 0;
    const totalMonthlyContribution = processedGoals
      .filter((g) => !g.isCompleted)
      .reduce((sum, g) => sum + g.monthlyContribution, 0);

    // Grouping by category
    const categoryGroupMap = {};
    processedGoals.forEach((g) => {
      const cat = g.category || "Other";
      if (!categoryGroupMap[cat]) {
        categoryGroupMap[cat] = {
          name: CATEGORY_META[cat]?.label || cat,
          categoryKey: cat,
          icon: CATEGORY_META[cat]?.icon || "🎯",
          color: CATEGORY_META[cat]?.chartColor || "#64748b",
          saved: 0,
          target: 0,
          count: 0,
        };
      }
      categoryGroupMap[cat].saved += g.currentAmount;
      categoryGroupMap[cat].target += g.targetAmount;
      categoryGroupMap[cat].count += 1;
    });

    const categoryDistribution = Object.values(categoryGroupMap).map((cat) => ({
      ...cat,
      percentage: cat.target > 0 ? Math.round((cat.saved / cat.target) * 100) : 0,
    }));

    // Comparative Bar Chart Data
    const comparisonChartData = processedGoals.map((g) => ({
      name: g.name.length > 18 ? `${g.name.substring(0, 16)}...` : g.name,
      fullName: g.name,
      target: g.targetAmount,
      saved: g.currentAmount,
      remaining: g.remainingAmount,
      percentage: g.percentage,
      category: g.category,
    }));

    // Pacing Leaderboard
    const leaderboardData = [...processedGoals].sort((a, b) => b.percentage - a.percentage);

    // Cumulative Savings Growth Projection (12-month outlook)
    const timelineData = [];
    const monthsAhead = 12;
    let runningProjectedSaved = totalSaved;

    for (let i = 0; i <= monthsAhead; i++) {
      const projDate = new Date(today);
      projDate.setMonth(projDate.getMonth() + i);
      const label = i === 0 ? "Now" : projDate.toLocaleDateString("en-US", { month: "short", year: "2-digit" });

      if (i > 0) {
        runningProjectedSaved = Math.min(totalTarget, runningProjectedSaved + totalMonthlyContribution);
      }

      timelineData.push({
        month: label,
        projectedSavings: runningProjectedSaved,
        totalTarget: totalTarget,
      });
    }

    // Smart Financial Recommendations & Insights
    const financialInsights = [];

    // Emergency Fund check
    const emergencyGoal = processedGoals.find((g) => g.category === "Emergency Fund");
    if (emergencyGoal) {
      if (emergencyGoal.isCompleted) {
        financialInsights.push({
          type: "success",
          icon: "🛡️",
          title: "Emergency Runway Fully Secured",
          description: `Outstanding! Your emergency fund target of ${formatCurrency(emergencyGoal.targetAmount)} is 100% funded, providing rock-solid resilience.`,
        });
      } else {
        financialInsights.push({
          type: "info",
          icon: "🛡️",
          title: "Emergency Buffer Progress",
          description: `Your emergency reserve is ${emergencyGoal.percentage}% funded (${formatCurrency(emergencyGoal.currentAmount)}). Maintaining ${formatCurrency(emergencyGoal.monthlyContribution)}/month will complete it by ${emergencyGoal.estimatedCompletionDate}.`,
        });
      }
    }

    // Near completion goal
    const nearCompletionGoal = processedGoals
      .filter((g) => !g.isCompleted && g.percentage >= 80)
      .sort((a, b) => b.percentage - a.percentage)[0];

    if (nearCompletionGoal) {
      financialInsights.push({
        type: "highlight",
        icon: "🎯",
        title: `Sprint Finish: "${nearCompletionGoal.name}"`,
        description: `You're at ${nearCompletionGoal.percentage}%! Only ${formatCurrency(nearCompletionGoal.remainingAmount)} remaining to cross the finish line.`,
      });
    }

    // Behind schedule goal
    const behindGoal = processedGoals.find((g) => g.paceStatus === "behind");
    if (behindGoal) {
      financialInsights.push({
        type: "warning",
        icon: "⚡",
        title: `Pace Adjustment for "${behindGoal.name}"`,
        description: `Currently projected to complete after your deadline. Increasing monthly savings by ${formatCurrency(behindGoal.requiredMonthlySavings - behindGoal.monthlyContribution)} will get you back on schedule.`,
      });
    }

    // Portfolio velocity
    if (totalMonthlyContribution > 0) {
      const overallMonthsToComplete = totalRemaining > 0 ? Math.ceil(totalRemaining / totalMonthlyContribution) : 0;
      financialInsights.push({
        type: "trend",
        icon: "📈",
        title: "Portfolio Savings Velocity",
        description: `You are investing ${formatCurrency(totalMonthlyContribution)} each month across all active goals. At this sustained rate, you will reach your targets in approx ${overallMonthsToComplete} months.`,
      });
    }

    return {
      goals: processedGoals,
      currency,
      formatCurrency,
      totalGoals,
      completedGoals,
      activeGoals,
      totalTarget,
      totalSaved,
      totalRemaining,
      overallPercentage,
      totalMonthlyContribution,
      categoryDistribution,
      comparisonChartData,
      leaderboardData,
      timelineData,
      financialInsights,
    };
  }, [state.goals, state.currency]);
};

export default useGoals;
