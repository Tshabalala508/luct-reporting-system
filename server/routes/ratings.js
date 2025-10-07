const express = require('express');
const {
    getAllRatings,
    getRatingById,
    getRatingsByLecturer,
    getRatingsByStudent,
    getRatingsByFaculty,
    createRating,
    updateRating,
    deleteRating,
    searchRatings,
    exportRatingsToExcel
} = require('../controllers/ratingController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all ratings
router.get('/', authenticateToken, getAllRatings);

// Get rating by ID
router.get('/:id', authenticateToken, getRatingById);

// Get ratings by lecturer
router.get('/lecturer/:lecturerId', authenticateToken, getRatingsByLecturer);

// Get ratings by student
router.get('/student/:studentId', authenticateToken, getRatingsByStudent);

// Get ratings by faculty
router.get('/faculty/:faculty', authenticateToken, getRatingsByFaculty);

// Create rating (students only)
router.post('/', authenticateToken, authorizeRoles('student'), createRating);

// Update rating (students only)
router.put('/:id', authenticateToken, authorizeRoles('student'), updateRating);

// Delete rating (students only)
router.delete('/:id', authenticateToken, authorizeRoles('student'), deleteRating);

// Search ratings
router.get('/search', authenticateToken, searchRatings);

// Export ratings to Excel
router.get('/export/excel', authenticateToken, authorizeRoles('prl', 'pl'), exportRatingsToExcel);

module.exports = router;
