import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import DashboardGrid from "../components/dashboard/DashboardGrid";
import SummaryCards from "../components/dashboard/SummaryCards";
import IncomeExpenseChart from "../components/dashboard/IncomeExpenseChart";
import ExpensePieChart from "../components/dashboard/ExpensePieChart";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import BudgetProgress from "../components/dashboard/BudgetProgress";
import FinancialInsights from "../components/dashboard/FinancialInsights";
import SavingsTrend from "../components/dashboard/SavingsTrend";
import TopSpendingCategories from "../components/dashboard/TopSpendingCategories";
import MonthlyComparison from "../components/dashboard/MonthlyComparison";

const Dashboard = () => {
  const { state } = useContext(AppContext);

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>

        <p className="text-sm sm:text-base text-gray-500">
          Welcome to your personal finance dashboard.
        </p>
      </div>

      <DashboardGrid>
        {/* Summary Cards */}
        <SummaryCards />

        {/* Charts */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          <IncomeExpenseChart />
          <ExpensePieChart />
        </section>

        <section className="grid grid-cols-1 gap-4 sm:gap-6">
          <SavingsTrend />
        </section>

        {/* Bottom Widgets */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          <RecentTransactions />
          <TopSpendingCategories />
          <MonthlyComparison />
          <BudgetProgress />
        </section>

        {/* Insights */}
        <section>
          <FinancialInsights />
        </section>
      </DashboardGrid>
    </div>
  );
};

export default Dashboard;
