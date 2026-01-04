const summaryService = require('../services/summaryService');

const getSummary = async (req, res, next) => {
  try {
    const filters = {
      userId: req.query.userId,
      startDate: req.query.startDate,
      endDate: req.query.endDate
    };
    
    Object.keys(filters).forEach(key => filters[key] === undefined && delete filters[key]);
    
    const summary = await summaryService.getFinancialSummary(filters);
    res.json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

const getMonthlyReport = async (req, res, next) => {
  try {
    const filters = {
      userId: req.query.userId
    };
    
    Object.keys(filters).forEach(key => filters[key] === undefined && delete filters[key]);
    
    const report = await summaryService.getMonthlyReport(filters);
    res.json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

const getSmartTips = async (req, res, next) => {
  try {
    const userId = req.query.userId;
    const tips = await summaryService.getSmartTips(userId);
    res.json({ success: true, data: tips });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getMonthlyReport,
  getSmartTips
};

