import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import useMonthlyChartData from "../../hooks/useMonthlyChartData";

const IncomeExpenseChart = () => {
  const data = useMonthlyChartData();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Monthly Income vs Expense</h2>

      <div className="h-64 sm:h-72 lg:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" tick={{ fontSize: 11 }} />

            <YAxis
              width={52}
              tick={{ fontSize: 11 }}
              tickFormatter={(val) =>
                val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val
              }
            />

            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 0,
                }).format(value)
              }
            />

            {/* <Legend verticalAlign="top" height={36} /> */}
            <Legend wrapperStyle={{ fontSize: 12 }} />

            <Bar
              dataKey="income"
              name="Income"
              fill="#22c55e"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="expense"
              name="Expense"
              fill="#ef4444"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
