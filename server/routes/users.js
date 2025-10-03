const express = require('express');
const {
    getAllUsers,
    getUserById,
    getLecturers,
    updateUser,
    deleteUser
} = require('../controllers/userController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all users (Admin only - but since no admin, maybe PL)
router.get('/', authenticateToken, authorizeRoles('pl'), getAllUsers);

// Get single user
router.get('/:id', authenticateToken, getUserById);

// Get lecturers
router.get('/lecturers', authenticateToken, getLecturers);

// Update user (PL only)
router.put('/:id', authenticateToken, authorizeRoles('pl'), updateUser);

// Delete user (PL only)
router.delete('/:id', authenticateToken, authorizeRoles('pl'), deleteUser);

module.exports = router;
