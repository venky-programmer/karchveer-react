const exportCSV = (transactions) => {
  if (!transactions.length) {
    alert("No transactions available to export.");
    return;
  }

  const headers = ["Title", "Category", "Type", "Amount", "Date"];

  const rows = transactions.map((transaction) => [
    transaction.title,
    transaction.category,
    transaction.type,
    transaction.amount,
    transaction.date,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = `Expense_Report_${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export default exportCSV;
