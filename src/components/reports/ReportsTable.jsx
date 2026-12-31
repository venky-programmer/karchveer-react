import { useReportsContext } from "../../context/ReportsContext";
import useReportsTable from "../../hooks/useReportsTable";
import exportCSV from "../../utils/exportCSV";
import exportExcel from "../../utils/exportExcel";
import exportPDF from "../../utils/exportPDF";

/* ─────────────────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────────────────── */
const formatCurrency = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

/* ─────────────────────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────────────────────── */
const SortIcon = ({ active, dir }) => {
  if (!active)
    return (
      <span className="ml-1 text-gray-300 text-xs select-none">⇅</span>
    );
  return (
    <span className="ml-1 text-blue-500 text-xs select-none font-bold">
      {dir === "asc" ? "↑" : "↓"}
    </span>
  );
};

const TypeBadge = ({ type }) => {
  const isIncome = type === "income";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        isIncome
          ? "bg-emerald-100 text-emerald-700"
          : "bg-red-100 text-red-600"
      }`}
    >
      <span>{isIncome ? "▲" : "▼"}</span>
      {isIncome ? "Income" : "Expense"}
    </span>
  );
};

const CategoryBadge = ({ category }) => {
  const colors = {
    Food: "bg-orange-100 text-orange-700",
    Transport: "bg-sky-100 text-sky-700",
    Shopping: "bg-pink-100 text-pink-700",
    Entertainment: "bg-purple-100 text-purple-700",
    Bills: "bg-yellow-100 text-yellow-700",
    Healthcare: "bg-teal-100 text-teal-700",
    Salary: "bg-emerald-100 text-emerald-700",
    Other: "bg-gray-100 text-gray-600",
  };
  const cls = colors[category] || "bg-gray-100 text-gray-600";
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}
    >
      {category}
    </span>
  );
};

/* Empty state */
const EmptyState = ({ isFiltered }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="text-6xl mb-4 select-none">🔍</div>
    <h3 className="text-lg font-semibold text-gray-700 mb-2">
      {isFiltered ? "No matching transactions" : "No transactions yet"}
    </h3>
    <p className="text-sm text-gray-400 max-w-xs">
      {isFiltered
        ? "Try adjusting your search query or date range to find what you're looking for."
        : "Add your first transaction to start tracking your finances."}
    </p>
  </div>
);

/* Pagination */
const Pagination = ({ page, totalPages, totalCount, pageSize, onPage }) => {
  const from = Math.min((page - 1) * pageSize + 1, totalCount);
  const to = Math.min(page * pageSize, totalCount);

  const pages = [];
  const delta = 1;
  const left = Math.max(2, page - delta);
  const right = Math.min(totalPages - 1, page + delta);

  pages.push(1);
  if (left > 2) pages.push("…");
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < totalPages - 1) pages.push("…");
  if (totalPages > 1) pages.push(totalPages);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-100">
      <p className="text-sm text-gray-500">
        Showing <span className="font-medium text-gray-700">{from}</span>–
        <span className="font-medium text-gray-700">{to}</span> of{" "}
        <span className="font-medium text-gray-700">{totalCount}</span>{" "}
        transaction{totalCount !== 1 ? "s" : ""}
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="px-2.5 py-1.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          aria-label="Previous page"
        >
          ‹
        </button>

        {pages.map((p, i) =>
          p === "…" ? (
            <span
              key={`ellipsis-${i}`}
              className="px-2 py-1.5 text-gray-400 text-sm select-none"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPage(p)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition ${
                p === page
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
          className="px-2.5 py-1.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   Main Component
───────────────────────────────────────────────────────────── */
const ReportsTable = () => {
  const { startDate, endDate } = useReportsContext();

  const {
    rows,
    allFilteredRows,
    summary,
    currency,
    search,
    handleSearch,
    sortKey,
    sortDir,
    handleSort,
    page,
    totalPages,
    totalCount,
    setPage,
    pageSize,
  } = useReportsTable(startDate, endDate);

  const columns = [
    { key: "title", label: "Title", align: "left" },
    { key: "category", label: "Category", align: "left" },
    { key: "type", label: "Type", align: "left" },
    { key: "amount", label: "Amount", align: "right" },
    { key: "date", label: "Date", align: "left" },
  ];

  const isFiltered = search.trim().length > 0 || totalCount === 0;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden min-w-0">
      {/* ── Header ── */}
      <div className="px-4 sm:px-6 pt-5 sm:pt-6 pb-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
              Transaction Report
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
              All transactions in the selected date range
            </p>
          </div>

          {/* Quick export buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => exportCSV(allFilteredRows)}
              title="Export filtered rows to CSV"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
            >
              ↓ CSV
            </button>
            <button
              onClick={() => exportExcel(allFilteredRows)}
              title="Export filtered rows to Excel"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
            >
              ↓ Excel
            </button>
            <button
              onClick={() => exportPDF(allFilteredRows)}
              title="Export filtered rows to PDF"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition"
            >
              ↓ PDF
            </button>
          </div>
        </div>

        {/* ── Summary strip ── */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 min-w-0">
            <p className="text-xs text-emerald-600 font-medium uppercase tracking-wide">
              Total Income
            </p>
            <p className="text-lg font-bold text-emerald-700 mt-0.5 break-words">
              {formatCurrency(summary.totalIncome, currency)}
            </p>
          </div>
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 min-w-0">
            <p className="text-xs text-red-500 font-medium uppercase tracking-wide">
              Total Expense
            </p>
            <p className="text-lg font-bold text-red-600 mt-0.5 break-words">
              {formatCurrency(summary.totalExpense, currency)}
            </p>
          </div>
          <div
            className={`rounded-xl px-4 py-3 border min-w-0 ${
              summary.balance >= 0
                ? "bg-blue-50 border-blue-100"
                : "bg-orange-50 border-orange-100"
            }`}
          >
            <p
              className={`text-xs font-medium uppercase tracking-wide ${
                summary.balance >= 0 ? "text-blue-600" : "text-orange-600"
              }`}
            >
              Net Balance
            </p>
            <p
              className={`text-lg font-bold mt-0.5 break-words ${
                summary.balance >= 0 ? "text-blue-700" : "text-orange-700"
              }`}
            >
              {formatCurrency(summary.balance, currency)}
            </p>
          </div>
        </div>
      </div>

      {/* ── Search bar ── */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-100 bg-gray-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none text-sm">
            🔍
          </span>
          <input
            id="reports-table-search"
            type="text"
            placeholder="Search by title, category, type…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
          />
          {search && (
            <button
              onClick={() => handleSearch("")}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 text-sm"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Mobile sort control */}
        <div className="flex md:hidden items-center gap-2">
          <label
            htmlFor="reports-mobile-sort"
            className="text-xs font-semibold text-gray-500 uppercase tracking-wider shrink-0"
          >
            Sort:
          </label>
          <select
            id="reports-mobile-sort"
            value={sortKey}
            onChange={(e) => handleSort(e.target.value)}
            className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {columns.map((col) => (
              <option key={col.key} value={col.key}>
                {col.label} ({sortKey === col.key ? (sortDir === "asc" ? "↑" : "↓") : "⇅"})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Table / Mobile Cards ── */}
      <div>
        {rows.length === 0 ? (
          <EmptyState isFiltered={isFiltered} />
        ) : (
          <>
            {/* Mobile card list (< md) */}
            <div className="md:hidden divide-y divide-gray-100">
              {rows.map((row, idx) => {
                const globalIdx = (page - 1) * pageSize + idx + 1;
                const isIncome = row.type === "income";
                return (
                  <div key={row.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400 font-mono">
                            #{globalIdx}
                          </span>
                          <span className="font-semibold text-gray-800 text-sm truncate">
                            {row.title || "—"}
                          </span>
                        </div>
                        {row.note && (
                          <p className="text-xs text-gray-400 mt-0.5 truncate">
                            {row.note}
                          </p>
                        )}
                      </div>

                      <span
                        className={`font-bold text-sm tabular-nums shrink-0 whitespace-nowrap ${
                          isIncome ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {isIncome ? "+" : "−"}
                        {formatCurrency(Number(row.amount), currency)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <CategoryBadge category={row.category} />
                        <TypeBadge type={row.type} />
                      </div>
                      <span className="text-gray-500 whitespace-nowrap">
                        {formatDate(row.date)}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Mobile period total */}
              <div className="p-4 bg-gray-50 border-t-2 border-gray-200 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-gray-600 uppercase tracking-wide">
                    Period Total
                  </p>
                  <p className="text-gray-400 mt-0.5">
                    {totalCount} txn{totalCount !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="text-right space-y-0.5">
                  <p className="text-emerald-600 font-semibold">
                    +{formatCurrency(summary.totalIncome, currency)}
                  </p>
                  <p className="text-red-500 font-semibold">
                    −{formatCurrency(summary.totalExpense, currency)}
                  </p>
                  <p
                    className={`text-sm font-bold border-t border-gray-300 pt-0.5 ${
                      summary.balance >= 0 ? "text-blue-700" : "text-orange-600"
                    }`}
                  >
                    {formatCurrency(summary.balance, currency)}
                  </p>
                </div>
              </div>
            </div>

            {/* Tablet / Desktop table (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-8">
                  #
                </th>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:text-gray-800 transition ${
                      col.align === "right" ? "text-right" : "text-left"
                    }`}
                    onClick={() => handleSort(col.key)}
                    aria-sort={
                      sortKey === col.key
                        ? sortDir === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <span className="inline-flex items-center">
                      {col.label}
                      <SortIcon active={sortKey === col.key} dir={sortDir} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {rows.map((row, idx) => {
                const globalIdx = (page - 1) * pageSize + idx + 1;
                const isIncome = row.type === "income";
                return (
                  <tr
                    key={row.id}
                    className="hover:bg-blue-50/30 transition-colors duration-100 group"
                  >
                    {/* Row number */}
                    <td className="px-4 py-3.5 text-xs text-gray-300 font-mono">
                      {globalIdx}
                    </td>

                    {/* Title */}
                    <td className="px-4 py-3.5">
                      <span className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors">
                        {row.title || "—"}
                      </span>
                      {row.note && (
                        <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[180px]">
                          {row.note}
                        </p>
                      )}
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3.5">
                      <CategoryBadge category={row.category} />
                    </td>

                    {/* Type */}
                    <td className="px-4 py-3.5">
                      <TypeBadge type={row.type} />
                    </td>

                    {/* Amount */}
                    <td className="px-4 py-3.5 text-right">
                      <span
                        className={`font-semibold tabular-nums ${
                          isIncome ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {isIncome ? "+" : "−"}
                        {formatCurrency(Number(row.amount), currency)}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5 text-gray-500 whitespace-nowrap">
                      {formatDate(row.date)}
                    </td>
                  </tr>
                );
              })}
            </tbody>

            {/* ── Summary footer row ── */}
            <tfoot>
              <tr className="bg-gray-50 border-t-2 border-gray-200">
                <td
                  colSpan={3}
                  className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Period Total
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {/* Type column – blank */}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex flex-col items-end gap-0.5">
                    <span className="text-xs text-emerald-600 font-semibold">
                      +{formatCurrency(summary.totalIncome, currency)}
                    </span>
                    <span className="text-xs text-red-500 font-semibold">
                      −{formatCurrency(summary.totalExpense, currency)}
                    </span>
                    <span
                      className={`text-sm font-bold border-t border-gray-300 pt-0.5 mt-0.5 ${
                        summary.balance >= 0
                          ? "text-blue-700"
                          : "text-orange-600"
                      }`}
                    >
                      {formatCurrency(summary.balance, currency)}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-gray-400">
                  {totalCount} txn{totalCount !== 1 ? "s" : ""}
                </td>
              </tr>
            </tfoot>
          </table>
            </div>
          </>
        )}
      </div>

      {/* ── Pagination ── */}
      {rows.length > 0 && (
        <div className="px-4 sm:px-6 py-4">
          <Pagination
            page={page}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={pageSize}
            onPage={setPage}
          />
        </div>
      )}
    </div>
  );
};

export default ReportsTable;
