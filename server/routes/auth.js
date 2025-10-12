const express = require('express');
const { register, login, me } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Register route
router.post('/register', [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('full_name').notEmpty(),
    body('role').isIn(['student', 'lecturer', 'prl', 'pl']),
    body('faculty').optional()
], register);

// Login route
router.post('/login', [
    body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
], login);

// Me route
router.get('/me', authenticateToken, me);

module.exports = router;
