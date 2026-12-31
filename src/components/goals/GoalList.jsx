import { useState, useMemo } from "react";
import GoalCard from "./GoalCard";
import { GOAL_CATEGORIES } from "../../constants/appConstants";
import { FiSearch, FiPlus, FiTarget, FiX } from "react-icons/fi";

const GoalList = ({
  goals,
  onEdit,
  onDelete,
  onAddFunds,
  onCreateNew,
  formatCurrency,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("COMPLETION_DESC");

  // Filtering & Sorting
  const filteredGoals = useMemo(() => {
    return goals
      .filter((goal) => {
        // Search filter
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const matchesName = goal.name.toLowerCase().includes(term);
          const matchesNotes = goal.notes?.toLowerCase().includes(term);
          const matchesCategory = goal.category.toLowerCase().includes(term);
          if (!matchesName && !matchesNotes && !matchesCategory) return false;
        }

        // Category filter
        if (selectedCategory !== "ALL" && goal.category !== selectedCategory) {
          return false;
        }

        // Status filter
        if (selectedStatus === "COMPLETED" && !goal.isCompleted) return false;
        if (selectedStatus === "IN_PROGRESS" && goal.isCompleted) return false;
        if (selectedStatus === "BEHIND" && goal.paceStatus !== "behind") return false;
        if (selectedStatus === "ON_TRACK" && (goal.paceStatus !== "on_track" && goal.paceStatus !== "ahead")) return false;

        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "COMPLETION_DESC":
            return b.exactPercentage - a.exactPercentage;
          case "COMPLETION_ASC":
            return a.exactPercentage - b.exactPercentage;
          case "AMOUNT_DESC":
            return b.targetAmount - a.targetAmount;
          case "AMOUNT_ASC":
            return a.targetAmount - b.targetAmount;
          case "TARGET_DATE_ASC":
            if (!a.targetDate) return 1;
            if (!b.targetDate) return -1;
            return new Date(a.targetDate) - new Date(b.targetDate);
          case "NAME_ASC":
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
  }, [goals, searchTerm, selectedCategory, selectedStatus, sortBy]);

  const hasActiveFilters =
    searchTerm.trim() !== "" || selectedCategory !== "ALL" || selectedStatus !== "ALL";

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("ALL");
    setSelectedStatus("ALL");
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls Toolbar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <FiSearch />
            </div>
            <input
              type="text"
              placeholder="Search goals by name, category, or notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <FiX size={15} />
              </button>
            )}
          </div>

          {/* New Goal Button */}
          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-500/20 transition-all cursor-pointer whitespace-nowrap"
          >
            <FiPlus size={16} />
            <span>Create Goal</span>
          </button>
        </div>

        {/* Filter Dropdowns & Sorters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-3 pt-2 border-t border-gray-100 text-sm">
          {/* Category Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider shrink-0">
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full lg:w-auto px-3 py-1.5 bg-slate-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="ALL">All Categories ({goals.length})</option>
              {GOAL_CATEGORIES.map((cat) => {
                const count = goals.filter((g) => g.category === cat.id).length;
                return (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.label} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider shrink-0">
              Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full lg:w-auto px-3 py-1.5 bg-slate-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed 🎉</option>
              <option value="ON_TRACK">On Track / Ahead</option>
              <option value="BEHIND">Behind Schedule ⚠️</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 lg:ml-auto sm:col-span-2 lg:col-span-1">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider shrink-0">
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full lg:w-auto px-3 py-1.5 bg-slate-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="COMPLETION_DESC">Completion % (Highest first)</option>
              <option value="COMPLETION_ASC">Completion % (Lowest first)</option>
              <option value="TARGET_DATE_ASC">Deadline (Soonest first)</option>
              <option value="AMOUNT_DESC">Target Amount (Highest)</option>
              <option value="AMOUNT_ASC">Target Amount (Lowest)</option>
              <option value="NAME_ASC">Goal Name (A-Z)</option>
            </select>
          </div>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold px-2 py-1 rounded hover:bg-blue-50 transition cursor-pointer justify-self-start"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Goals Cards Grid */}
      {filteredGoals.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
            <FiTarget />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            {hasActiveFilters ? "No matching goals found" : "No financial goals yet"}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
            {hasActiveFilters
              ? "Try adjusting your search terms or filters to find what you are looking for."
              : "Start by defining your target milestones like an Emergency Fund, Dream Vacation, New Car, or House Down Payment."}
          </p>
          {hasActiveFilters ? (
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-gray-700 rounded-xl text-sm font-semibold transition cursor-pointer"
            >
              Clear All Filters
            </button>
          ) : (
            <button
              onClick={onCreateNew}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-500/20 transition cursor-pointer"
            >
              + Create Your First Goal
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {filteredGoals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onEdit={onEdit}
              onDelete={onDelete}
              onAddFunds={onAddFunds}
              formatCurrency={formatCurrency}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GoalList;
