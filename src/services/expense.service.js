const Expense = require('../models/expense.model');
const { generateMonthlyExcel } = require('../utils/excel');

const monthRange = (monthStr) => {
  // monthStr: YYYY-MM
  const start = new Date(`${monthStr}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);
  return { start, end };
};

exports.create = async (userId, payload) => {
  return await Expense.create({ ...payload, userId });
};

exports.list = async (userId, filters = {}) => {
  const query = { userId };
  if (filters.category) query.category = filters.category;
  if (filters.paymentMethod) query.paymentMethod = filters.paymentMethod;
  if (filters.month) {
    const { start, end } = monthRange(filters.month);
    query.date = { $gte: start, $lt: end };
  }
  return await Expense.find(query).sort({ date: -1 });
};

exports.get = async (userId, id) => {
  return await Expense.findOne({ _id: id, userId });
};

exports.update = async (userId, id, payload) => {
  return await Expense.findOneAndUpdate({ _id: id, userId }, payload, { new: true });
};

exports.remove = async (userId, id) => {
  await Expense.findOneAndDelete({ _id: id, userId });
  return { message: 'Expense deleted' };
};

exports.summary = async (userId, month) => {
  const { start, end } = monthRange(month);
  const match = { userId, date: { $gte: start, $lt: end } };

  const [totalsByCategory, totalsByPayment] = await Promise.all([
    Expense.aggregate([
      { $match: match },
      { $group: { _id: '$category', amount: { $sum: '$amount' } } },
      { $project: { _id: 0, category: '$_id', amount: 1 } }
    ]),
    Expense.aggregate([
      { $match: match },
      { $group: { _id: '$paymentMethod', amount: { $sum: '$amount' } } },
      { $project: { _id: 0, paymentMethod: '$_id', amount: 1 } }
    ])
  ]);

  const total = totalsByCategory.reduce((s, x) => s + x.amount, 0);

  return {
    month,
    total,
    byCategory: totalsByCategory,
    byPaymentMethod: totalsByPayment
  };
};

exports.exportExcel = async (userId, month) => {
  const expenses = await this.list(userId, { month });
  return await generateMonthlyExcel(expenses, month);
};
