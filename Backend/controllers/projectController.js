const db = require('../config/database');

const projectController = {
    // Get all projects
    getAllProjects: (req, res) => {
        const query = 'SELECT * FROM projects ORDER BY created_at DESC';
        
        db.query(query, (err, results) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Failed to fetch projects' 
                });
            }

            res.json({ 
                success: true, 
                projects: results 
            });
        });
    },

    // Get revenue (CRITICAL BUSINESS LOGIC)
    getRevenue: (req, res) => {
        // SUM budget ONLY for Completed projects
        const query = 'SELECT SUM(budget) as total FROM projects WHERE status = "Completed"';
        
        db.query(query, (err, results) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Failed to calculate revenue' 
                });
            }

            const totalRevenue = results[0].total || 0;

            res.json({ 
                success: true, 
                revenue: totalRevenue 
            });
        });
    },

    // Create project (PROTECTED)
    createProject: (req, res) => {
        const { name, type, status, budget } = req.body;

        // Validation
        if (!name || !type || !status || !budget) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        const query = 'INSERT INTO projects (name, type, status, budget) VALUES (?, ?, ?, ?)';
        
        db.query(query, [name, type, status, budget], (err, result) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Failed to create project' 
                });
            }

            res.status(201).json({
                success: true,
                message: 'Project created successfully',
                project: {
                    id: result.insertId,
                    name,
                    type,
                    status,
                    budget
                }
            });
        });
    },

    // Update project status
    updateProject: (req, res) => {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ 
                success: false, 
                message: 'Status is required' 
            });
        }

        const query = 'UPDATE projects SET status = ? WHERE id = ?';
        
        db.query(query, [status, id], (err, result) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Failed to update project' 
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ 
                    success: false, 
                    message: 'Project not found' 
                });
            }

            res.json({
                success: true,
                message: 'Project updated successfully'
            });
        });
    }
};

module.exports = projectController;
