const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authMiddleware = require('../middleware/auth');

// GET /api/projects - Get all projects (Protected)
router.get('/', authMiddleware, projectController.getAllProjects);

// GET /api/projects/revenue - Get total revenue (Protected)
router.get('/revenue', authMiddleware, projectController.getRevenue);

// POST /api/projects - Create project (PROTECTED - Critical)
router.post('/', authMiddleware, projectController.createProject);

// PUT /api/projects/:id - Update project (Protected)
router.put('/:id', authMiddleware, projectController.updateProject);

module.exports = router;
