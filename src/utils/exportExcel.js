import * as XLSX from "xlsx";

const exportExcel = (transactions) => {
  if (!transactions.length) {
    alert("No transactions available to export.");
    return;
  }

  const data = transactions.map((transaction) => ({
    Title: transaction.title,
    Category: transaction.category,
    Type: transaction.type,
    Amount: Number(transaction.amount),
    Date: transaction.date,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Expense Report");

  XLSX.writeFile(
    workbook,
    `Expense_Report_${new Date().toISOString().slice(0, 10)}.xlsx`,
  );
};

export default exportExcel;
