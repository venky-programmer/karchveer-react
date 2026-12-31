import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
} from "recharts";

import useMonthlyReport from "../../hooks/useMonthlyReport";

const MonthlyReportChart = () => {
  const data = useMonthlyReport();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Monthly Income vs Expense</h2>

      <div className="h-64 sm:h-80 lg:h-96 w-full">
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

            <Tooltip />

            <Legend wrapperStyle={{ fontSize: 12 }} />

            <Bar
              dataKey="income"
              name="Income"
              fill="#16a34a"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="expense"
              name="Expense"
              fill="#dc2626"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyReportChart;
