const express = require('express');
const {
    getAllCourses,
    getCourseById,
    getCoursesByFaculty,
    createCourse,
    updateCourse,
    deleteCourse,
    searchCourses,
    exportCoursesToExcel
} = require('../controllers/courseController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all courses
router.get('/', authenticateToken, getAllCourses);

// Get course by ID
router.get('/:id', authenticateToken, getCourseById);

// Get courses by faculty
router.get('/faculty/:faculty', authenticateToken, getCoursesByFaculty);

// Create course (PL and PRL only)
router.post('/', authenticateToken, authorizeRoles('pl', 'prl'), createCourse);

// Update course (PL and PRL only)
router.put('/:id', authenticateToken, authorizeRoles('pl', 'prl'), updateCourse);

// Delete course (PL and PRL only)
router.delete('/:id', authenticateToken, authorizeRoles('pl', 'prl'), deleteCourse);

// Search courses
router.get('/search', authenticateToken, searchCourses);

// Export courses to Excel
router.get('/export/excel', authenticateToken, authorizeRoles('pl', 'prl'), exportCoursesToExcel);

module.exports = router;
