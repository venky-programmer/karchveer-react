const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB");
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const printReport = (transactions) => {
  if (!transactions.length) {
    alert("No transactions available to print.");
    return;
  }

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow pop-ups to print the report.");
    return;
  }

  const rows = transactions
    .map(
      (transaction) => `
      <tr>
        <td>${escapeHtml(transaction.title)}</td>
        <td>${escapeHtml(transaction.category)}</td>
        <td>${escapeHtml(transaction.type)}</td>
        <td>₹ ${escapeHtml(Number(transaction.amount).toLocaleString("en-IN"))}</td>
        <td>${escapeHtml(formatDate(transaction.date))}</td>
      </tr>
    `,
    )
    .join("");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Expense Tracker Report</title>

        <style>
          body{
            font-family: Arial, sans-serif;
            padding:30px;
          }

          h1{
            text-align:center;
            margin-bottom:10px;
          }

          p{
            text-align:center;
            color:#555;
            margin-bottom:30px;
          }

          table{
            width:100%;
            border-collapse:collapse;
          }

          th,td{
            border:1px solid #ddd;
            padding:10px;
            text-align:left;
          }

          th{
            background:#2563eb;
            color:white;
          }

          tr:nth-child(even){
            background:#f5f5f5;
          }

          @media print{
            body{
              margin:0;
            }
          }
        </style>
      </head>

      <body>

        <h1>Expense Tracker Report</h1>

        <p>
          Generated on:
          ${formatDate(new Date())}
        </p>

        <table>

          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>

        </table>

      </body>
    </html>
  `);

  printWindow.document.close();

  printWindow.focus();

  printWindow.print();

  printWindow.close();
};

export default printReport;
