const express = require('express');
const router = express.Router();
const summaryController = require('../controllers/summaryController');

// Summary and analytics routes
router.get('/', summaryController.getSummary);
router.get('/monthly', summaryController.getMonthlyReport);
router.get('/tips', summaryController.getSmartTips);

module.exports = router;

