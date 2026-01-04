const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");
const { validateTransaction } = require("../middleware/validator");

// Transaction routes
router.post("/", validateTransaction, transactionController.createTransaction);
router.get("/", transactionController.getAllTransactions);
router.get("/:id", transactionController.getTransactionById);
router.patch("/:id", transactionController.updateTransaction);
router.delete("/:id", transactionController.deleteTransaction);

module.exports = router;
