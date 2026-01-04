const transactionModel = require('../models/transactionModel');
const cache = require('../utils/cache');
const { getSummary, getMonthlyTrends } = require('../utils/analytics');
const { getSavingTips } = require('../utils/aiHelper');

const CACHE_TTL = 60000; // 1 minute

const getFinancialSummary = async (filters = {}) => {
  const cacheKey = `summary_${JSON.stringify(filters)}`;
  
  // Check cache first
  const cached = cache.get(cacheKey);
  if (cached) {
    return { ...cached, fromCache: true };
  }

  const transactions = await transactionModel.findAll(filters);
  const summary = getSummary(transactions);
  
  // Cache the result
  cache.set(cacheKey, summary, CACHE_TTL);
  
  return { ...summary, fromCache: false };
};

const getMonthlyReport = async (filters = {}) => {
  const cacheKey = `monthly_${JSON.stringify(filters)}`;
  
  const cached = cache.get(cacheKey);
  if (cached) {
    return { ...cached, fromCache: true };
  }

  const transactions = await transactionModel.findAll(filters);
  const trends = getMonthlyTrends(transactions);
  
  cache.set(cacheKey, trends, CACHE_TTL);
  
  return { ...trends, fromCache: false };
};

const getSmartTips = async (userId) => {
  const transactions = await transactionModel.findAll({ userId });
  const summary = getSummary(transactions);
  const tips = getSavingTips(summary, transactions);
  
  return { summary, tips };
};

module.exports = {
  getFinancialSummary,
  getMonthlyReport,
  getSmartTips
};

