import React from "react";
import { FiPaperclip, FiExternalLink } from "react-icons/fi";

const TransactionCard = ({ transaction, onEdit, onDelete, currency = "INR" }) => {
  const transactionId = transaction.id || transaction._id;

  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-gray-100">
      <div className="space-y-1 min-w-0 w-full sm:flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-bold text-gray-800 text-base break-words">{transaction.title}</h3>
          {transaction.receipt && (
            <a
              href={transaction.receipt}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded-md transition shrink-0"
              title="View attached receipt"
            >
              <FiPaperclip size={11} />
              <span>Receipt</span>
              <FiExternalLink size={10} />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span className="font-semibold text-gray-600 bg-slate-100 px-2 py-0.5 rounded-md">
            {transaction.category}
          </span>
          <span>•</span>
          <span>
            {new Date(transaction.date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
          {transaction.notes && (
            <>
              <span>•</span>
              <span className="italic text-gray-400 truncate max-w-full sm:max-w-xs">
                "{transaction.notes}"
              </span>
            </>
          )}
        </div>

        <div>
          <span
            className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
              transaction.type === "income"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
          >
            {transaction.type === "income" ? "+ Income" : "- Expense"}
          </span>
        </div>
      </div>

      <div className="text-right w-full sm:w-auto flex flex-row sm:flex-col justify-between sm:justify-center items-center sm:items-end gap-2 pt-2 sm:pt-0 border-t border-gray-100 sm:border-t-0 shrink-0">
        <p
          className={`font-black text-lg ${
            transaction.type === "income" ? "text-emerald-600" : "text-gray-900"
          }`}
        >
          {transaction.type === "income" ? "+" : "-"}
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency || "INR",
            maximumFractionDigits: 0,
          }).format(transaction.amount)}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(transaction)}
            className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-xs transition cursor-pointer"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(transactionId)}
            className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-xs transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(TransactionCard);
