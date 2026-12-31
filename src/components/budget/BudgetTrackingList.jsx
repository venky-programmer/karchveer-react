import React from "react";
import { FiAlertTriangle, FiCheckCircle } from "react-icons/fi";

const BudgetTrackingList = ({ trackingList, alerts, currency }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Over Budget":
        return {
          bg: "bg-red-50 text-red-700 border-red-100",
          badge: "bg-red-100 text-red-800",
          bar: "bg-red-500",
        };
      case "Near Limit":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-100",
          badge: "bg-amber-100 text-amber-800",
          bar: "bg-amber-500",
        };
      case "On Track":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-100",
          badge: "bg-emerald-100 text-emerald-800",
          bar: "bg-emerald-500",
        };
      default:
        return {
          bg: "bg-gray-50 text-gray-700 border-gray-100",
          badge: "bg-gray-100 text-gray-800",
          bar: "bg-gray-400",
        };
    }
  };

  // Split into Total vs categories
  const totalItem = trackingList.find((item) => item.category === "Total");
  const categoryItems = trackingList.filter((item) => item.category !== "Total");

  return (
    <div className="space-y-6">
      {/* 1. Alerts Section */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map((alert, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 p-4 rounded-xl border text-sm font-medium transition-all ${
                alert.type === "danger"
                  ? "bg-red-50 text-red-800 border-red-200"
                  : "bg-amber-50 text-amber-800 border-amber-200"
              }`}
            >
              <FiAlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>{alert.message}</div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Total Budget Tracking Card */}
      {totalItem && (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider mb-2">
                Overall Budget Status
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                Monthly Spending Limit
              </h3>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                getStatusStyles(totalItem.status).badge
              }`}>
                {totalItem.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 mb-6">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase">Limit</p>
              <p className="text-xl font-bold text-gray-800">{formatCurrency(totalItem.budget)}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase">Spent</p>
              <p className="text-xl font-bold text-gray-800">{formatCurrency(totalItem.actual)}</p>
            </div>
            <div className={`p-4 rounded-xl border ${
              totalItem.remaining >= 0 ? "bg-emerald-50/30 border-emerald-100" : "bg-red-50/30 border-red-100"
            }`}>
              <p className="text-xs font-semibold text-gray-500 uppercase">
                {totalItem.remaining >= 0 ? "Remaining" : "Over Budget"}
              </p>
              <p className={`text-xl font-bold ${
                totalItem.remaining >= 0 ? "text-emerald-700" : "text-red-700"
              }`}>
                {formatCurrency(Math.abs(totalItem.remaining))}
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
              <span>Progress</span>
              <span>{totalItem.percentage.toFixed(0)}% Used</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  getStatusStyles(totalItem.status).bar
                }`}
                style={{ width: `${Math.min(totalItem.percentage, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. Category Budgets Grid */}
      <div>
        <h4 className="text-base font-bold text-gray-800 mb-4">Category Limits</h4>
        
        {categoryItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-400 text-sm">
            No category limits to track. Configure category budgets to monitor spending.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categoryItems.map((item) => {
              const styles = getStatusStyles(item.status);
              const isOver = item.remaining < 0;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5 space-y-4 hover:shadow-md transition-all min-w-0"
                >
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="font-bold text-gray-800 text-sm md:text-base truncate">
                      {item.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 ${styles.badge}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <div className="text-gray-500 text-xs">
                      Spent: <span className="font-bold text-gray-700">{formatCurrency(item.actual)}</span>
                    </div>
                    {item.budget > 0 ? (
                      <div className="text-gray-500 text-xs">
                        Limit: <span className="font-bold text-gray-700">{formatCurrency(item.budget)}</span>
                      </div>
                    ) : (
                      <div className="text-gray-400 text-xs italic">
                        No limit set
                      </div>
                    )}
                  </div>

                  {item.budget > 0 && (
                    <div className="space-y-1">
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
                          style={{ width: `${Math.min(item.percentage, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-semibold">
                        <span className="text-gray-400">
                          {item.percentage.toFixed(0)}% consumed
                        </span>
                        <span className={isOver ? "text-red-600 font-bold" : "text-emerald-600 font-bold"}>
                          {isOver
                            ? `${formatCurrency(Math.abs(item.remaining))} Over`
                            : `${formatCurrency(item.remaining)} Left`}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(BudgetTrackingList);
