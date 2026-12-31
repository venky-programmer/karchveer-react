import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  FiTrendingUp,
  FiTarget,
  FiAward,
  FiDollarSign,
} from "react-icons/fi";

const PIE_COLORS = ["#f59e0b", "#0284c7", "#8b5cf6", "#10b981", "#6366f1", "#3b82f6", "#14b8a6", "#64748b"];

const CustomBarTooltip = ({ active, payload, label, formatCurrency }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs space-y-1.5 min-w-[200px]">
        <p className="font-bold text-sm text-blue-300">{data.fullName || label}</p>
        <div className="border-t border-slate-800 pt-1.5 space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Target:</span>
            <span className="font-semibold text-white">{formatCurrency(data.target)}</span>
          </div>
          <div className="flex justify-between text-emerald-400">
            <span>Saved:</span>
            <span className="font-semibold">{formatCurrency(data.saved)}</span>
          </div>
          <div className="flex justify-between text-amber-400">
            <span>Remaining:</span>
            <span className="font-semibold">{formatCurrency(data.remaining)}</span>
          </div>
          <div className="flex justify-between text-sky-400 pt-1 border-t border-slate-800">
            <span>Progress:</span>
            <span className="font-bold">{data.percentage}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const CustomPieTooltip = ({ active, payload, formatCurrency }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs min-w-[170px]">
        <p className="font-bold text-sm text-blue-300 flex items-center gap-1.5">
          <span>{data.payload.icon}</span>
          <span>{data.name}</span>
        </p>
        <div className="mt-1.5 space-y-1 text-slate-300">
          <div className="flex justify-between">
            <span>Saved:</span>
            <span className="font-semibold text-emerald-400">
              {formatCurrency(data.value)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Target:</span>
            <span className="font-semibold text-white">
              {formatCurrency(data.payload.target)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Goals:</span>
            <span className="font-semibold text-white">{data.payload.count}</span>
          </div>
          <div className="flex justify-between text-sky-400 pt-1 border-t border-slate-800">
            <span>Completion:</span>
            <span className="font-bold">{data.payload.percentage}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const CustomTimelineTooltip = ({ active, payload, label, formatCurrency }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs space-y-1 min-w-[180px]">
        <p className="font-bold text-blue-300">{label}</p>
        <div className="flex justify-between text-emerald-400">
          <span>Projected Saved:</span>
          <span className="font-semibold">
            {formatCurrency(payload[0].value)}
          </span>
        </div>
        {payload[1] && (
          <div className="flex justify-between text-slate-400">
            <span>Total Target:</span>
            <span className="font-semibold text-white">
              {formatCurrency(payload[1].value)}
            </span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

const GoalAnalytics = ({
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
  formatCurrency,
}) => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. TOP STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Target */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0">
            <FiTarget />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Total Target
            </span>
            <h4 className="text-xl font-extrabold text-gray-900 mt-0.5">
              {formatCurrency(totalTarget)}
            </h4>
            <span className="text-xs text-gray-400">
              Across {totalGoals} financial {totalGoals === 1 ? "goal" : "goals"}
            </span>
          </div>
        </div>

        {/* Total Saved */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl shrink-0">
            <FiDollarSign />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Current Saved
            </span>
            <h4 className="text-xl font-extrabold text-emerald-600 mt-0.5">
              {formatCurrency(totalSaved)}
            </h4>
            <span className="text-xs text-gray-400">
              {overallPercentage}% of total target
            </span>
          </div>
        </div>

        {/* Monthly Commitment */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl shrink-0">
            <FiTrendingUp />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Monthly Savings Pace
            </span>
            <h4 className="text-xl font-extrabold text-indigo-600 mt-0.5">
              {formatCurrency(totalMonthlyContribution)}
              <span className="text-xs font-normal text-gray-500">/mo</span>
            </h4>
            <span className="text-xs text-gray-400">Active monthly contributions</span>
          </div>
        </div>

        {/* Goals Achieved */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl shrink-0">
            <FiAward />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Goals Achieved
            </span>
            <h4 className="text-xl font-extrabold text-amber-600 mt-0.5">
              {completedGoals} / {totalGoals}
            </h4>
            <span className="text-xs text-gray-400">
              {activeGoals} ongoing {activeGoals === 1 ? "milestone" : "milestones"}
            </span>
          </div>
        </div>
      </div>

      {/* 2. OVERALL PROGRESS HERO BAR */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-2xl p-5 sm:p-6 text-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <div>
            <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
              Portfolio Health
            </span>
            <h3 className="text-lg sm:text-xl font-bold mt-0.5">Overall Goal Completion Rate</h3>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{overallPercentage}%</span>
            <span className="text-xs text-blue-200 block">
              {formatCurrency(totalRemaining)} remaining to save
            </span>
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden p-0.5 backdrop-blur-xs">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 rounded-full transition-all duration-700"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] sm:text-xs text-blue-200 font-medium">
          <span>0%</span>
          <span className="hidden xs:inline sm:inline">25%</span>
          <span>50%</span>
          <span className="hidden xs:inline sm:inline">75%</span>
          <span>100% Target</span>
        </div>
      </div>

      {/* 3. CHARTS ROW 1: Target vs Saved BarChart & Category Distribution Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Target vs Saved Bar Chart */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">Target vs Current Saved</h3>
                <p className="text-xs text-gray-500">
                  Side-by-side comparison of target milestone vs actual accumulated funds
                </p>
              </div>
            </div>

            <div className="h-64 sm:h-80 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonChartData} margin={{ top: 10, right: 10, left: -10, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#64748b", fontSize: 10 }}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                  />
                  <YAxis
                    width={44}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)}
                  />
                  <Tooltip
                    content={<CustomBarTooltip formatCurrency={formatCurrency} />}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    wrapperStyle={{ paddingBottom: 15, fontSize: 12 }}
                  />
                  <Bar
                    dataKey="target"
                    name="Target Goal"
                    fill="#cbd5e1"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="saved"
                    name="Current Saved"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Distribution Pie / Donut Chart */}
        <div className="lg:col-span-5 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">Savings Allocation</h3>
                <p className="text-xs text-gray-500">
                  Share of saved capital across goal categories
                </p>
              </div>
            </div>

            <div className="h-56 sm:h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    dataKey="saved"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="45%"
                    outerRadius="78%"
                    paddingAngle={4}
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<CustomPieTooltip formatCurrency={formatCurrency} />}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Custom Category Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-100 text-xs">
              {categoryDistribution.map((entry, idx) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: entry.color || PIE_COLORS[idx % PIE_COLORS.length],
                    }}
                  />
                  <span className="truncate text-gray-600 font-medium">
                    {entry.icon} {entry.name}
                  </span>
                  <span className="ml-auto font-bold text-gray-800">
                    {formatCurrency(entry.saved)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. CHARTS ROW 2: Projected Growth Timeline & Progress Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Cumulative Savings Timeline Projection */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                12-Month Projected Growth Timeline
              </h3>
              <p className="text-xs text-gray-500">
                Forecasted portfolio growth at current monthly rate ({formatCurrency(totalMonthlyContribution)}/mo)
              </p>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="savingsProjGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} />
                <YAxis
                  width={44}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)}
                />
                <Tooltip content={<CustomTimelineTooltip formatCurrency={formatCurrency} />} />
                <Area
                  type="monotone"
                  dataKey="projectedSavings"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#savingsProjGrad)"
                  name="Projected Total"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Completion Leaderboard */}
        <div className="lg:col-span-5 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">Goal Completion Leaderboard</h3>
                <p className="text-xs text-gray-500">Sorted by completion percentage</p>
              </div>
            </div>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {leaderboardData.map((goal, idx) => (
                <div key={goal.id} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="font-bold text-gray-400 w-4">#{idx + 1}</span>
                      <span className="truncate font-semibold text-gray-800">
                        {goal.catMeta?.icon} {goal.name}
                      </span>
                    </div>
                    <span className="font-bold text-gray-900 ml-2">
                      {goal.percentage}%
                    </span>
                  </div>

                  {/* Micro Progress Bar */}
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        goal.isCompleted
                          ? "bg-emerald-500"
                          : goal.percentage >= 70
                          ? "bg-blue-600"
                          : goal.percentage >= 40
                          ? "bg-sky-500"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${goal.percentage}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[11px] text-gray-400">
                    <span>{formatCurrency(goal.currentAmount)}</span>
                    <span>{formatCurrency(goal.targetAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5. SMART FINANCIAL INSIGHTS & RECOMMENDATIONS */}
      {financialInsights && financialInsights.length > 0 && (
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                Smart Financial Insights & Recommendations
              </h3>
              <p className="text-xs text-gray-500">
                Actionable algorithmic guidance tailored to your goals and savings pace
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {financialInsights.map((insight, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 flex items-start gap-3.5 hover:bg-slate-50 transition"
              >
                <div className="text-2xl shrink-0 p-1.5 bg-white rounded-xl shadow-2xs">
                  {insight.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800">{insight.title}</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalAnalytics;
