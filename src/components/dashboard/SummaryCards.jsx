import { useContext, useMemo } from "react";
import { AppContext } from "../../context/AppContext";
import useDashboardData from "../../hooks/useDashboardData";
import SummaryCard from "./SummaryCard";

const SummaryCards = () => {
  const { income, expense, balance, savings, currency } = useDashboardData();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const cards = [
    {
      title: "Total Income",
      value: formatCurrency(income),
      icon: "💰",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      title: "Total Expense",
      value: formatCurrency(expense),
      icon: "💸",
      bgColor: "bg-red-50",
      textColor: "text-red-600",
    },
    {
      title: "Current Balance",
      value: formatCurrency(balance),
      icon: "💵",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      title: "Savings",
      value: formatCurrency(savings),
      icon: "📈",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
      {cards.map((card) => (
        <SummaryCard
          key={card.title}
          title={card.title}
          value={card.value}
          icon={card.icon}
          bgColor={card.bgColor}
          textColor={card.textColor}
        />
      ))}
    </div>
  );
};

export default SummaryCards;
