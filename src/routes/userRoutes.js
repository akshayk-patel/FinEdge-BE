const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { validateUser, validateLogin } = require("../middleware/validator");
const { authenticate } = require("../middleware/auth");

// Public routes
router.post("/", validateUser, userController.createUser);
router.post("/login", validateLogin, userController.login);

// Protected routes
router.get("/", authenticate, userController.getAllUsers);
router.get("/:id", authenticate, userController.getUserById);
router.patch("/:id", authenticate, userController.updateUser);
router.delete("/:id", authenticate, userController.deleteUser);

module.exports = router;
