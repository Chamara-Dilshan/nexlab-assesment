const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

// GET /api/users - Get all users (Protected)
router.get('/', authMiddleware, userController.getAllUsers);

// POST /api/users - Create user (PROTECTED - Critical)
router.post('/', authMiddleware, userController.createUser);

module.exports = router;