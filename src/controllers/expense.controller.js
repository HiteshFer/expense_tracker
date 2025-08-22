const expenseService = require('../services/expense.service');

exports.create = async (req, res, next) => {
  try {
    const exp = await expenseService.create(req.user._id, req.body);
    res.status(201).json(exp);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const { month, category, paymentMethod } = req.query;
    const data = await expenseService.list(req.user._id, { month, category, paymentMethod });
    res.json(data);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const exp = await expenseService.get(req.user._id, req.params.id);
    if (!exp) return res.status(404).json({ message: 'Not found' });
    res.json(exp);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const exp = await expenseService.update(req.user._id, req.params.id, req.body);
    if (!exp) return res.status(404).json({ message: 'Not found' });
    res.json(exp);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const result = await expenseService.remove(req.user._id, req.params.id);
    res.json(result);
  } catch (err) { next(err); }
};

exports.summary = async (req, res, next) => {
  try {
    const { month } = req.query;
    if (!month) return res.status(400).json({ message: 'month (YYYY-MM) is required' });
    const result = await expenseService.summary(req.user._id, month);
    res.json(result);
  } catch (err) { next(err); }
};

exports.exportExcel = async (req, res, next) => {
  try {
    const { month } = req.query;
    if (!month) return res.status(400).json({ message: 'month (YYYY-MM) is required' });
    const buffer = await expenseService.exportExcel(req.user._id, month);
    res.setHeader('Content-Disposition', `attachment; filename=expenses-${month}.xlsx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) { next(err); }
};
