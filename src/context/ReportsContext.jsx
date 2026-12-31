import { createContext, useContext } from "react";
import useReportFilters from "../hooks/useReportFilters";

const ReportsContext = createContext();

export const ReportsProvider = ({ children }) => {
  const reportFilters = useReportFilters();

  return (
    <ReportsContext.Provider value={reportFilters}>
      {children}
    </ReportsContext.Provider>
  );
};

export const useReportsContext = () => {
  const context = useContext(ReportsContext);

  if (!context) {
    throw new Error("useReportsContext must be used inside ReportsProvider");
  }

  return context;
};
