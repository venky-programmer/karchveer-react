import { useReportsContext } from "../../context/ReportsContext";
import useReportSummary from "../../hooks/useReportSummary";

const ReportSummaryCards = () => {
  const { startDate, endDate } = useReportsContext();

  const { currency, totalIncome, totalExpense, balance, totalTransactions } =
    useReportSummary(startDate, endDate);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const cards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
      color: "text-green-600",
    },
    {
      title: "Total Expense",
      value: formatCurrency(totalExpense),
      color: "text-red-600",
    },
    {
      title: "Net Balance",
      value: formatCurrency(balance),
      color: balance >= 0 ? "text-blue-600" : "text-red-600",
    },
    {
      title: "Transactions",
      value: totalTransactions,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
      {cards.map((card) => (
        <div key={card.title} className="bg-white rounded-xl shadow-md p-4 sm:p-6 min-w-0">
          <p className="text-gray-500 text-xs sm:text-sm">{card.title}</p>

          <h2 className={`text-2xl sm:text-3xl font-bold mt-2 sm:mt-3 break-words ${card.color}`}>
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default ReportSummaryCards;
