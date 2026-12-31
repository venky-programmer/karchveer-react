import { useState, useContext } from "react";
import useGoals from "../hooks/useGoals";
import GoalList from "../components/goals/GoalList";
import GoalAnalytics from "../components/goals/GoalAnalytics";
import GoalFormModal from "../components/goals/GoalFormModal";
import GoalDepositModal from "../components/goals/GoalDepositModal";
import ConfirmationModal from "../components/common/ConfirmationModal";
import { AppContext } from "../context/AppContext";
import { showSuccessToast, showErrorToast } from "../utils/toast";
import { FiPlus, FiBarChart2, FiList } from "react-icons/fi";

const Goals = () => {
  const { deleteGoal } = useContext(AppContext);
  const goalsData = useGoals();

  const [activeTab, setActiveTab] = useState("tracking"); // "tracking" | "analytics"
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [depositGoal, setDepositGoal] = useState(null);
  const [deletingGoal, setDeletingGoal] = useState(null);

  const handleCreateNew = () => {
    setEditingGoal(null);
    setIsFormOpen(true);
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingGoal(null);
  };

  const handleDeleteClick = (goal) => {
    setDeletingGoal(goal);
  };

  const handleConfirmDelete = async () => {
    if (deletingGoal) {
      try {
        const goalId = deletingGoal.id || deletingGoal._id;
        await deleteGoal(goalId);
        showSuccessToast(`Goal "${deletingGoal.name}" deleted successfully!`, "🗑️");
      } catch (err) {
        showErrorToast(err.message || "Failed to delete goal");
      } finally {
        setDeletingGoal(null);
      }
    }
  };

  const handleAddFunds = (goal) => {
    setDepositGoal(goal);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          {/* <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
              Module 5
            </span>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Karchveer
            </span>
          </div> */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Financial Goals</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
            Track your milestones: Savings Goals, Emergency Fund, Vacation Goal, Car Goal, and House Goal.
            Monitor progress bars, completion %, and estimated completion dates.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCreateNew}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-500/20 transition-all cursor-pointer whitespace-nowrap"
          >
            <FiPlus size={16} />
            <span>New Goal</span>
          </button>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex border-b border-gray-200 gap-4 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab("tracking")}
          className={`pb-3 font-semibold text-sm transition-all border-b-2 px-1 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === "tracking"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <FiList size={16} />
          <span>Track & Manage ({goalsData.totalGoals})</span>
        </button>

        <button
          onClick={() => setActiveTab("analytics")}
          className={`pb-3 font-semibold text-sm transition-all border-b-2 px-1 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === "analytics"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <FiBarChart2 size={16} />
          <span>Goal Analytics</span>
        </button>
      </div>

      {/* 3. Tab Content */}
      {activeTab === "tracking" ? (
        <GoalList
          goals={goalsData.goals}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onAddFunds={handleAddFunds}
          onCreateNew={handleCreateNew}
          formatCurrency={goalsData.formatCurrency}
        />
      ) : (
        <GoalAnalytics
          totalGoals={goalsData.totalGoals}
          completedGoals={goalsData.completedGoals}
          activeGoals={goalsData.activeGoals}
          totalTarget={goalsData.totalTarget}
          totalSaved={goalsData.totalSaved}
          totalRemaining={goalsData.totalRemaining}
          overallPercentage={goalsData.overallPercentage}
          totalMonthlyContribution={goalsData.totalMonthlyContribution}
          categoryDistribution={goalsData.categoryDistribution}
          comparisonChartData={goalsData.comparisonChartData}
          leaderboardData={goalsData.leaderboardData}
          timelineData={goalsData.timelineData}
          financialInsights={goalsData.financialInsights}
          formatCurrency={goalsData.formatCurrency}
        />
      )}

      {/* 4. Modals */}
      {/* Create / Edit Goal Modal */}
      <GoalFormModal
        isOpen={isFormOpen}
        editingGoal={editingGoal}
        onClose={handleCloseForm}
      />

      {/* Quick Deposit Funds Modal */}
      <GoalDepositModal
        isOpen={!!depositGoal}
        goal={depositGoal}
        onClose={() => setDepositGoal(null)}
        formatCurrency={goalsData.formatCurrency}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!deletingGoal}
        title="Delete Financial Goal"
        message={`Are you sure you want to delete "${deletingGoal?.name}"? All logged progress and contribution records will be removed.`}
        onCancel={() => setDeletingGoal(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Goals;
