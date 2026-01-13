const db = require('../config/database');

const userController = {
    // Get all users
    getAllUsers: (req, res) => {
        const query = 'SELECT id, email, created_at FROM users ORDER BY created_at DESC';
        
        db.query(query, (err, results) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Failed to fetch users' 
                });
            }

            res.json({ 
                success: true, 
                users: results 
            });
        });
    },

    // Create new admin user (PROTECTED)
    createUser: (req, res) => {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 6 characters' 
            });
        }

        // Check if email already exists
        const checkQuery = 'SELECT * FROM users WHERE email = ?';
        db.query(checkQuery, [email], (err, results) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Database error' 
                });
            }

            if (results.length > 0) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Email already exists' 
                });
            }

            // Create user
            const insertQuery = 'INSERT INTO users (email, password) VALUES (?, ?)';
            db.query(insertQuery, [email, password], (err, result) => {
                if (err) {
                    return res.status(500).json({ 
                        success: false, 
                        message: 'Failed to create user' 
                    });
                }

                res.status(201).json({
                    success: true,
                    message: 'Admin user created successfully',
                    user: {
                        id: result.insertId,
                        email: email
                    }
                });
            });
        });
    }
};

module.exports = userController;
