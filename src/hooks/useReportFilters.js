import { useState, useCallback } from "react";

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getToday = () => formatDate(new Date());

const getFirstDayOfMonth = () => {
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  return formatDate(firstDay);
};

const useReportFilters = () => {
  const [startDate, setStartDate] = useState(getFirstDayOfMonth());

  const [endDate, setEndDate] = useState(getToday());

  const setThisMonth = useCallback(() => {
    setStartDate(getFirstDayOfMonth());
    setEndDate(getToday());
  }, []);

  const setLastMonth = useCallback(() => {
    const today = new Date();

    const first = new Date(today.getFullYear(), today.getMonth() - 1, 1);

    const last = new Date(today.getFullYear(), today.getMonth(), 0);

    setStartDate(formatDate(first));
    setEndDate(formatDate(last));
  }, []);

  const setLastThreeMonths = useCallback(() => {
    const today = new Date();

    const first = new Date(today.getFullYear(), today.getMonth() - 2, 1);

    setStartDate(formatDate(first));
    setEndDate(getToday());
  }, []);

  const setThisYear = useCallback(() => {
    const today = new Date();

    const first = new Date(today.getFullYear(), 0, 1);

    setStartDate(formatDate(first));
    setEndDate(getToday());
  }, []);

  const resetFilters = useCallback(() => {
    setThisMonth();
  }, [setThisMonth]);

  return {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    setThisMonth,
    setLastMonth,
    setLastThreeMonths,
    setThisYear,
    resetFilters,
  };
};

export default useReportFilters;
