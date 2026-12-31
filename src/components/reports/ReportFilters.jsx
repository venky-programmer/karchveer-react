import { useReportsContext } from "../../context/ReportsContext";

const ReportFilters = () => {
  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    setThisMonth,
    setLastMonth,
    setLastThreeMonths,
    setThisYear,
    resetFilters,
  } = useReportsContext();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Report Filters</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 sm:mb-6">
        <div>
          <label className="block mb-1.5 sm:mb-2 text-sm font-medium">Start Date</label>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-2.5 sm:p-3 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1.5 sm:mb-2 text-sm font-medium">End Date</label>

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-2.5 sm:p-3 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm">
        <button
          onClick={setThisMonth}
          className="px-3.5 sm:px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-medium cursor-pointer transition"
        >
          This Month
        </button>

        <button
          onClick={setLastMonth}
          className="px-3.5 sm:px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-medium cursor-pointer transition"
        >
          Last Month
        </button>

        <button
          onClick={setLastThreeMonths}
          className="px-3.5 sm:px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-medium cursor-pointer transition"
        >
          Last 3 Months
        </button>

        <button
          onClick={setThisYear}
          className="px-3.5 sm:px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-medium cursor-pointer transition"
        >
          This Year
        </button>

        <button
          onClick={resetFilters}
          className="px-3.5 sm:px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-medium cursor-pointer transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ReportFilters;
