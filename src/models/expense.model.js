const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  paymentMethod: { type: String, enum: ['Cash','Card','UPI','NetBanking','Other'], default: 'Other' },
  amount: { type: Number, required: true, min: 0 },
  date: { type: Date, required: true },
  note: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);
