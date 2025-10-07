const express = require('express');
const {
    getAllClasses,
    getClassById,
    getClassesByLecturer,
    getClassesByCourse,
    createClass,
    updateClass,
    deleteClass,
    searchClasses,
    exportClassesToExcel
} = require('../controllers/classController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all classes
router.get('/', authenticateToken, getAllClasses);

// Get class by ID
router.get('/:id', authenticateToken, getClassById);

// Get classes by lecturer
router.get('/lecturer/:lecturerId', authenticateToken, getClassesByLecturer);

// Get classes by course
router.get('/course/:courseId', authenticateToken, getClassesByCourse);

// Create class (PL and PRL only)
router.post('/', authenticateToken, authorizeRoles('pl', 'prl'), createClass);

// Update class (PL and PRL only)
router.put('/:id', authenticateToken, authorizeRoles('pl', 'prl'), updateClass);

// Delete class (PL and PRL only)
router.delete('/:id', authenticateToken, authorizeRoles('pl', 'prl'), deleteClass);

// Search classes
router.get('/search', authenticateToken, searchClasses);

// Export classes to Excel
router.get('/export/excel', authenticateToken, authorizeRoles('pl', 'prl'), exportClassesToExcel);

module.exports = router;
