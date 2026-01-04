const budgetService = require('../services/budgetService');

const getAllBudgets = async (req, res, next) => {
  try {
    const budgets = await budgetService.getAllBudgets(req.query.userId);
    res.json({ success: true, data: budgets });
  } catch (error) {
    next(error);
  }
};

const getBudgetById = async (req, res, next) => {
  try {
    const budget = await budgetService.getBudgetById(req.params.id);
    res.json({ success: true, data: budget });
  } catch (error) {
    next(error);
  }
};

const createBudget = async (req, res, next) => {
  try {
    const budget = await budgetService.createBudget(req.body);
    res.status(201).json({ success: true, data: budget });
  } catch (error) {
    next(error);
  }
};

const updateBudget = async (req, res, next) => {
  try {
    const budget = await budgetService.updateBudget(req.params.id, req.body);
    res.json({ success: true, data: budget });
  } catch (error) {
    next(error);
  }
};

const deleteBudget = async (req, res, next) => {
  try {
    const result = await budgetService.deleteBudget(req.params.id);
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBudgets,
  getBudgetById,
  createBudget,
  updateBudget,
  deleteBudget
};

