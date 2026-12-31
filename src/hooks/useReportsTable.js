import { useState, useMemo, useCallback } from "react";
import useDashboardData from "./useDashboardData";

const PAGE_SIZE = 10;

const useReportsTable = (startDate, endDate) => {
  const { transactions, currency } = useDashboardData();

  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);

  // 1. Date-range filter
  const dateFiltered = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    return transactions.filter((t) => {
      const d = new Date(t.date);
      return d >= start && d <= end;
    });
  }, [transactions, startDate, endDate]);

  // 2. Search filter
  const searched = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return dateFiltered;
    return dateFiltered.filter(
      (t) =>
        t.title?.toLowerCase().includes(q) ||
        t.category?.toLowerCase().includes(q) ||
        t.type?.toLowerCase().includes(q) ||
        String(t.amount).includes(q)
    );
  }, [dateFiltered, search]);

  // 3. Sort
  const sorted = useMemo(() => {
    const copy = [...searched];
    copy.sort((a, b) => {
      let aVal, bVal;
      switch (sortKey) {
        case "title":
          aVal = (a.title || "").toLowerCase();
          bVal = (b.title || "").toLowerCase();
          break;
        case "category":
          aVal = (a.category || "").toLowerCase();
          bVal = (b.category || "").toLowerCase();
          break;
        case "type":
          aVal = (a.type || "").toLowerCase();
          bVal = (b.type || "").toLowerCase();
          break;
        case "amount":
          aVal = Number(a.amount);
          bVal = Number(b.amount);
          break;
        case "date":
        default:
          aVal = new Date(a.date).getTime();
          bVal = new Date(b.date).getTime();
          break;
      }
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [searched, sortKey, sortDir]);

  // 4. Summary (over date-filtered, not searched)
  const summary = useMemo(() => {
    const totalIncome = dateFiltered
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + Number(t.amount), 0);
    const totalExpense = dateFiltered
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + Number(t.amount), 0);
    return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
  }, [dateFiltered]);

  // 5. Pagination
  const totalCount = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  const safePage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, safePage]);

  const handleSort = useCallback(
    (key) => {
      if (sortKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("asc");
      }
      setPage(1);
    },
    [sortKey]
  );

  const handleSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  return {
    // data
    rows: paginated,
    allFilteredRows: sorted, // for export
    summary,
    currency,
    // search
    search,
    handleSearch,
    // sort
    sortKey,
    sortDir,
    handleSort,
    // pagination
    page: safePage,
    totalPages,
    totalCount,
    setPage,
    pageSize: PAGE_SIZE,
  };
};

export default useReportsTable;
