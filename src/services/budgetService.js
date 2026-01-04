const budgetModel = require('../models/budgetModel');
const { NotFoundError, ValidationError } = require('../utils/errors');

const getAllBudgets = async (userId) => {
  return await budgetModel.findAll(userId);
};

const getBudgetById = async (id) => {
  const budget = await budgetModel.findById(id);
  if (!budget) {
    throw new NotFoundError('Budget not found');
  }
  return budget;
};

const createBudget = async (budgetData) => {
  // Check if budget already exists for this month/year
  const existing = await budgetModel.findByUserAndMonth(
    budgetData.userId,
    budgetData.month,
    budgetData.year
  );
  
  if (existing) {
    throw new ValidationError('Budget already exists for this month');
  }

  const newBudget = await budgetModel.create({
    userId: budgetData.userId,
    month: budgetData.month,
    year: budgetData.year,
    monthlyGoal: budgetData.monthlyGoal,
    savingsTarget: budgetData.savingsTarget || 0,
    categories: budgetData.categories || {}
  });

  return newBudget;
};

const updateBudget = async (id, updates) => {
  const budget = await budgetModel.findById(id);
  if (!budget) {
    throw new NotFoundError('Budget not found');
  }

  const updatedBudget = await budgetModel.update(id, updates);
  return updatedBudget;
};

const deleteBudget = async (id) => {
  const deleted = await budgetModel.remove(id);
  if (!deleted) {
    throw new NotFoundError('Budget not found');
  }
  return { message: 'Budget deleted successfully' };
};

module.exports = {
  getAllBudgets,
  getBudgetById,
  createBudget,
  updateBudget,
  deleteBudget
};

