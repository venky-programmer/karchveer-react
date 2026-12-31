import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB");
};

const exportPDF = (transactions) => {
  if (!transactions.length) {
    alert("No transactions available to export.");
    return;
  }

  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text("Expense Tracker Report", 14, 18);

  // Generated Date
  doc.setFontSize(10);
  doc.text(`Generated on: ${formatDate(new Date())}`, 14, 26);

  // Table
  autoTable(doc, {
    startY: 35,
    head: [["Title", "Category", "Type", "Amount", "Date"]],
    body: transactions.map((transaction) => [
      transaction.title,
      transaction.category,
      transaction.type,
      `${Number(transaction.amount).toLocaleString("en-IN")}`,
      formatDate(transaction.date),
    ]),
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: 255,
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },
  });

  doc.save(`Expense_Report_${formatDate(new Date()).replace(/\//g, "-")}.pdf`);
};

export default exportPDF;
