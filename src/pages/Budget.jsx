import { useState } from "react";
import useBudget from "../hooks/useBudget";
import BudgetForm from "../components/budget/BudgetForm";
import BudgetList from "../components/budget/BudgetList";
import BudgetTrackingList from "../components/budget/BudgetTrackingList";
import BudgetAnalytics from "../components/budget/BudgetAnalytics";

const Budget = () => {
  // Default to current calendar month (e.g. "2026-07")
  const defaultMonthStr = new Date().toISOString().substring(0, 7);
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthStr);
  const [editingBudget, setEditingBudget] = useState(null);
  const [activeTab, setActiveTab] = useState("tracking"); // "tracking" or "analytics"

  // Load calculations via custom hook
  const budgetData = useBudget(selectedMonth);

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* 1. Header with Month Picker */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Budget Planner</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Establish financial discipline, monitor category limits, and simulate savings plans.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 w-full md:w-auto">
          <label className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider shrink-0">
            Viewing Month:
          </label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => {
              setSelectedMonth(e.target.value);
              setEditingBudget(null); // clear editing state on month switch
            }}
            className="w-full sm:w-auto border border-gray-200 p-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-700 bg-slate-50 cursor-pointer"
          />
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex border-b border-gray-200 gap-4 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab("tracking")}
          className={`pb-3 font-semibold text-sm transition-all border-b-2 px-1 whitespace-nowrap cursor-pointer ${
            activeTab === "tracking"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Track & Manage
        </button>
        <button
          onClick={() => setActiveTab("analytics")}
          className={`pb-3 font-semibold text-sm transition-all border-b-2 px-1 whitespace-nowrap cursor-pointer ${
            activeTab === "analytics"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Budget Analytics
        </button>
      </div>

      {/* 3. Panel Content */}
      {activeTab === "tracking" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left panel: Config and CRUD (BudgetForm & BudgetList) */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <BudgetForm
              editingBudget={editingBudget}
              setEditingBudget={setEditingBudget}
              defaultMonth={selectedMonth}
            />
            <BudgetList
              monthlyBudgets={budgetData.monthlyBudgets}
              onEdit={setEditingBudget}
              currency={budgetData.currency}
            />
          </div>

          {/* Right panel: Live Progress bars, warnings and indicators */}
          <div className="lg:col-span-7 min-w-0">
            <BudgetTrackingList
              trackingList={budgetData.trackingList}
              alerts={budgetData.alerts}
              currency={budgetData.currency}
            />
          </div>
        </div>
      ) : (
        <div>
          {/* Analytics Panel */}
          <BudgetAnalytics
            trends={budgetData.trends}
            trackingList={budgetData.trackingList}
            totalExpense={budgetData.totalExpense}
            totalIncome={budgetData.totalIncome}
            totalBudget={budgetData.totalBudget}
            expectedSavings={budgetData.expectedSavings}
            actualSavings={budgetData.actualSavings}
            savingsPercentage={budgetData.savingsPercentage}
            forecast={budgetData.forecast}
            currency={budgetData.currency}
          />
        </div>
      )}
    </div>
  );
};

export default Budget;
