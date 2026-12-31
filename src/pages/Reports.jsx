import { ReportsProvider } from "../context/ReportsContext";
import ReportFilters from "../components/reports/ReportFilters";
import ReportSummaryCards from "../components/reports/ReportSummaryCards";
import MonthlyReportChart from "../components/reports/MonthlyReportChart";
import { useReportsContext } from "../context/ReportsContext";
import YearlyReportChart from "../components/reports/YearlyReportChart";
import IncomeExpenseReport from "../components/reports/IncomeExpenseReport";
import CategoryExpenseChart from "../components/reports/CategoryExpenseChart";
import DailySpendingTrendChart from "../components/reports/DailySpendingTrendChart";
import HighestExpenseReport from "../components/reports/HighestExpenseReport";
import ExportSection from "../components/reports/ExportSection";
import ReportsTable from "../components/reports/ReportsTable";

const ReportsContent = () => {
  const { startDate, endDate } = useReportsContext();

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports</h1>

        <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">
          Analyze, compare and export your financial reports.
        </p>
      </div>

      {/* Summary */}
      <section>
        <ReportSummaryCards />
      </section>

      {/* Filters */}
      <section>
        <ReportFilters />
      </section>

      {/* Charts */}
      <section>
        <MonthlyReportChart />
      </section>

      {/* Income vs Expense Report */}
      <section>
        <IncomeExpenseReport />
      </section>

      {/* Category-wise Expense Report */}
      <section>
        <CategoryExpenseChart />
      </section>

      {/* Daily Spending Reports */}
      <section>
        <DailySpendingTrendChart />
      </section>

      {/* Highest Expense Report */}
      <section>
        <HighestExpenseReport />
      </section>

      {/* Yearly Reports */}
      <section>
        <YearlyReportChart />
      </section>

      {/* Table */}
      <section>
        <ReportsTable />
      </section>

      {/* Export */}
      <section>
        <ExportSection />
      </section>
    </div>
  );
};

const Reports = () => {
  return (
    <ReportsProvider>
      <ReportsContent />
    </ReportsProvider>
  );
};

export default Reports;
