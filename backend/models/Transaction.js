const mongoose = require('mongoose');

const CATEGORIES = ['Food', 'Transport', 'Salary', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  amount: { type: Number, required: true, min: 0.01 },
  category: { type: String, enum: CATEGORIES, required: true },
  note: { type: String, trim: true, default: '' },
  date: { type: Date, required: true, default: Date.now },
}, { timestamps: true });

transactionSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);
