const transactionModel = require('../models/transactionModel');
const { NotFoundError } = require('../utils/errors');
const { autoCategorize } = require('../utils/aiHelper');

const getAllTransactions = async (filters = {}) => {
  return await transactionModel.findAll(filters);
};

const getTransactionById = async (id) => {
  const transaction = await transactionModel.findById(id);
  if (!transaction) {
    throw new NotFoundError('Transaction not found');
  }
  return transaction;
};

const createTransaction = async (transactionData) => {
  // Auto-categorize if category not provided
  let category = transactionData.category;
  if (!category && transactionData.description) {
    category = autoCategorize(transactionData.description);
  }

  const newTransaction = await transactionModel.create({
    userId: transactionData.userId,
    type: transactionData.type, // 'income' or 'expense'
    category: category || 'other',
    amount: transactionData.amount,
    description: transactionData.description || '',
    date: transactionData.date || new Date().toISOString()
  });

  return newTransaction;
};

const updateTransaction = async (id, updates) => {
  const transaction = await transactionModel.findById(id);
  if (!transaction) {
    throw new NotFoundError('Transaction not found');
  }

  const updatedTransaction = await transactionModel.update(id, updates);
  return updatedTransaction;
};

const deleteTransaction = async (id) => {
  const deleted = await transactionModel.remove(id);
  if (!deleted) {
    throw new NotFoundError('Transaction not found');
  }
  return { message: 'Transaction deleted successfully' };
};

module.exports = {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
};

