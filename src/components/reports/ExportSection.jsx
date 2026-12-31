import useDashboardData from "../../hooks/useDashboardData";
import { useReportsContext } from "../../context/ReportsContext";
import exportCSV from "../../utils/exportCSV";
import exportExcel from "../../utils/exportExcel";
import exportPDF from "../../utils/exportPDF";
import printReport from "../../utils/printReport";

const ExportSection = () => {
  const { transactions } = useDashboardData();
  const { startDate, endDate } = useReportsContext();

  const filteredTransactions = transactions.filter((transaction) => {
    const transactionDate = new Date(transaction.date);

    const start = new Date(startDate);

    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    return transactionDate >= start && transactionDate <= end;
  });

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Export Reports</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          onClick={() => exportCSV(filteredTransactions)}
          className="bg-green-600 hover:bg-green-700 text-white rounded-lg py-3 transition"
        >
          Export CSV
        </button>

        <button
          onClick={() => exportExcel(filteredTransactions)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 transition"
        >
          Export Excel
        </button>

        <button
          onClick={() => exportPDF(filteredTransactions)}
          className="bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 transition"
        >
          Export PDF
        </button>

        <button
          onClick={() => printReport(filteredTransactions)}
          className="bg-gray-800 hover:bg-black text-white rounded-lg py-3 transition"
        >
          Print Report
        </button>
      </div>
    </div>
  );
};

export default ExportSection;
