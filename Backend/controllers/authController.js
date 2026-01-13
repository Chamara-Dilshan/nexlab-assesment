const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authController = {
    // Login
    login: (req, res) => {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        // Check user exists
        const query = 'SELECT * FROM users WHERE email = ?';
        db.query(query, [email], (err, results) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Database error' 
                });
            }

            if (results.length === 0) {
                return res.status(401).json({ 
                    success: false, 
                    message: 'Invalid email or password' 
                });
            }

            const user = results[0];

            // Simple password check (In production, use bcrypt)
            if (password !== user.password) {
                return res.status(401).json({ 
                    success: false, 
                    message: 'Invalid email or password' 
                });
            }

            // Generate JWT token
            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRE }
            );

            res.json({
                success: true,
                message: 'Login successful',
                token: token,
                user: {
                    id: user.id,
                    email: user.email
                }
            });
        });
    },

    // Verify Token (for frontend to check if logged in)
    verifyToken: (req, res) => {
        res.json({
            success: true,
            message: 'Token is valid',
            user: req.user
        });
    }
};

module.exports = authController;
