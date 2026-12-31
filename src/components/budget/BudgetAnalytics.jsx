import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ComposedChart,
  Line,
} from "recharts";
import { FiTrendingUp, FiTarget, FiZap, FiSliders } from "react-icons/fi";

const BudgetAnalytics = ({
  trends,
  trackingList,
  totalExpense,
  totalIncome,
  totalBudget,
  expectedSavings,
  actualSavings,
  savingsPercentage,
  forecast,
  currency,
}) => {
  // Simulator state
  const remainingDays = forecast.isCurrentMonth
    ? forecast.totalDays - forecast.currentDay
    : 0;

  const initialPlannedDaily = forecast.isCurrentMonth
    ? Math.max(0, Math.round(forecast.dailyAverage))
    : 0;

  const [simulatedDaily, setSimulatedDaily] = useState(initialPlannedDaily);

  // Sync simulator initial value when forecast details change
  useEffect(() => {
    setSimulatedDaily(initialPlannedDaily);
  }, [initialPlannedDaily]);

  const simulatedRemainingSpend = simulatedDaily * remainingDays;
  const simulatedTotalExpense = totalExpense + simulatedRemainingSpend;
  const simulatedDiff = simulatedTotalExpense - totalBudget;
  const simulatedIsOver = simulatedTotalExpense > totalBudget;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  // Grouped Category Comparison Data
  const comparisonData = trackingList
    .filter((item) => item.category !== "Total" && (item.budget > 0 || item.actual > 0))
    .map((item) => ({
      name: item.category,
      Budget: item.budget,
      Spent: item.actual,
    }));

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top row: Savings Goal & Forecasting */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. Savings Goal Progress */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 space-y-6 min-w-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <FiTarget className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">Savings Goal Progress</h3>
              <p className="text-xs text-gray-400">Based on Income vs Budgeted Limits</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-slate-50 p-4 rounded-xl min-w-0">
              <p className="text-xs text-gray-500 font-semibold uppercase">Expected Savings</p>
              <p className="text-lg sm:text-xl font-bold text-slate-800 break-words">{formatCurrency(expectedSavings)}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl min-w-0">
              <p className="text-xs text-gray-500 font-semibold uppercase">Actual Savings</p>
              <p className={`text-lg sm:text-xl font-bold break-words ${actualSavings >= expectedSavings ? "text-emerald-600" : "text-amber-600"}`}>
                {formatCurrency(actualSavings)}
              </p>
            </div>
          </div>

          {expectedSavings > 0 ? (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-gray-500">
                <span>Goal Achievement</span>
                <span>{savingsPercentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${savingsPercentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 text-center font-medium">
                {savingsPercentage >= 100
                  ? "🎉 Outstanding! You have reached your planned savings goal!"
                  : `You need ${formatCurrency(Math.max(0, expectedSavings - actualSavings))} more to hit your goal.`}
              </p>
            </div>
          ) : (
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-800 font-medium">
              ⚠️ Your monthly budget limits exceed or equal your total income.
              Consider lowering your limits to budget for positive savings.
            </div>
          )}
        </div>

        {/* 2. Forecast & Projections */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 space-y-6 min-w-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
              <FiZap className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">Month-End Expense Forecast</h3>
              <p className="text-xs text-gray-400">Projections based on daily run rate</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-semibold uppercase">Projected Total Spent</p>
                <p className="text-xl sm:text-2xl font-black text-slate-800 break-words">
                  {formatCurrency(forecast.forecastedExpense)}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  forecast.isOverBudget
                    ? "bg-red-100 text-red-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}>
                  {forecast.isOverBudget ? "Exceeds Budget" : "Within Budget"}
                </span>
                <p className="text-[10px] text-gray-400 mt-1.5 font-medium">
                  {forecast.isCurrentMonth
                    ? `Based on ${formatCurrency(forecast.dailyAverage)} / day`
                    : "Month completed"}
                </p>
              </div>
            </div>

            {/* Projection Analysis Statement */}
            <div className="text-xs text-gray-600 leading-relaxed font-medium">
              {forecast.isCurrentMonth ? (
                forecast.isOverBudget ? (
                  <span className="text-red-700">
                    🔴 At your current spending rate, you are projected to overshoot your budget of{" "}
                    <strong>{formatCurrency(totalBudget)}</strong> by{" "}
                    <strong>{formatCurrency(Math.abs(forecast.diff))}</strong>.
                  </span>
                ) : (
                  <span className="text-emerald-700">
                    🟢 Great job! At your current spending rate, you are projected to stay within your budget of{" "}
                    <strong>{formatCurrency(totalBudget)}</strong> by{" "}
                    <strong>{formatCurrency(Math.abs(forecast.diff))}</strong>.
                  </span>
                )
              ) : (
                <span>
                  Month has concluded. Total actual spending was{" "}
                  <strong>{formatCurrency(totalExpense)}</strong> vs a limit of{" "}
                  <strong>{formatCurrency(totalBudget)}</strong>.
                </span>
              )}
            </div>

            {/* Interactive Daily Spend Adjuster Simulator */}
            {forecast.isCurrentMonth && remainingDays > 0 && (
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs">
                  <span className="font-semibold text-gray-600 flex items-center gap-1.5">
                    <FiSliders className="w-4 h-4 text-gray-400" /> Daily Spend Simulator
                  </span>
                  <span className="text-gray-500 font-bold bg-slate-100 px-2 py-0.5 rounded w-fit">
                    {formatCurrency(simulatedDaily)}/day for next {remainingDays} days
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max={Math.max(10000, initialPlannedDaily * 2.5)}
                  step="50"
                  value={simulatedDaily}
                  onChange={(e) => setSimulatedDaily(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />

                <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase">
                  <span>₹0</span>
                  <span>₹{Math.max(10000, initialPlannedDaily * 2.5).toLocaleString("en-IN")}</span>
                </div>

                <div className={`p-3 rounded-lg border text-xs font-semibold flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 ${
                  simulatedIsOver ? "bg-red-50/55 text-red-800 border-red-100" : "bg-emerald-50/55 text-emerald-800 border-emerald-100"
                }`}>
                  <span>Simulated Final Spend:</span>
                  <span>
                    {formatCurrency(simulatedTotalExpense)} ({simulatedIsOver ? "Exceeds by " : "Savings of "}
                    {formatCurrency(Math.abs(simulatedDiff))})
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Budget Trends Chart */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 min-w-0">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
            <FiTrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-800">Budget vs. Spend Trends</h3>
            <p className="text-xs text-gray-400">Past 6 months comparison</p>
          </div>
        </div>

        <div className="h-64 sm:h-80 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trends} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis
                width={48}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 11 }}
                tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)}
              />
              <Tooltip
                contentStyle={{ background: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0" }}
                formatter={(value) => formatCurrency(value)}
              />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Bar dataKey="Spent" fill="#F43F5E" radius={[4, 4, 0, 0]} barSize={24} />
              <Line type="monotone" dataKey="Budget" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, stroke: "#2563EB", strokeWidth: 2, fill: "#ffffff" }} activeDot={{ r: 6 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. Category Budget vs Actuals Chart */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 min-w-0">
        <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1 sm:mb-2">Category-wise Budget vs. Actual</h3>
        <p className="text-xs text-gray-400 mb-4 sm:mb-6">Visual breakdown of allowances vs spending</p>

        {comparisonData.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            No active category budgets or spending to compare for this month.
          </div>
        ) : (
          <div className="h-64 sm:h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -12, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis
                  width={48}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)}
                />
                <Tooltip
                  contentStyle={{ background: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0" }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Bar dataKey="Budget" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Spent" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetAnalytics;
