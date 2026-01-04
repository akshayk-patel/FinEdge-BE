const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');
const { validateBudget } = require('../middleware/validator');

// Budget routes
router.post('/', validateBudget, budgetController.createBudget);
router.get('/', budgetController.getAllBudgets);
router.get('/:id', budgetController.getBudgetById);
router.patch('/:id', budgetController.updateBudget);
router.delete('/:id', budgetController.deleteBudget);

module.exports = router;

