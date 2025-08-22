const ExcelJS = require('exceljs');

exports.generateMonthlyExcel = async (expenses, monthStr) => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(`Expenses ${monthStr}`);

  ws.columns = [
    { header: 'Date', key: 'date', width: 15 },
    { header: 'Title', key: 'title', width: 30 },
    { header: 'Category', key: 'category', width: 20 },
    { header: 'Payment Method', key: 'paymentMethod', width: 18 },
    { header: 'Amount', key: 'amount', width: 12 },
    { header: 'Note', key: 'note', width: 30 }
  ];

  expenses.forEach(e => {
    ws.addRow({
      date: new Date(e.date).toISOString().slice(0,10),
      title: e.title,
      category: e.category,
      paymentMethod: e.paymentMethod,
      amount: e.amount,
      note: e.note || ''
    });
  });

  // Total row
  const total = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  ws.addRow({});
  ws.addRow({ title: 'Total', amount: total });

  return await wb.xlsx.writeBuffer();
};
