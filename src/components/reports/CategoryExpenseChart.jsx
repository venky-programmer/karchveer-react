import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend,
} from "recharts";

import useCategoryExpenseReport from "../../hooks/useCategoryExpenseReport";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#ca8a04",
  "#9333ea",
  "#ea580c",
  "#0891b2",
  "#be123c",
];

const CategoryExpenseChart = () => {
  const data = useCategoryExpenseReport();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
        Category-wise Expense Report
      </h2>

      <div className="h-72 sm:h-80 lg:h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="45%"
              outerRadius="72%"
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CategoryExpenseChart;
