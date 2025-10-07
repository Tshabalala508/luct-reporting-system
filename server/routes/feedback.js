const express = require('express');
const {
    getAllFeedback,
    getFeedbackById,
    getFeedbackByReport,
    getFeedbackByPRL,
    getFeedbackByFaculty,
    createFeedback,
    updateFeedback,
    deleteFeedback,
    searchFeedback,
    exportFeedbackToExcel
} = require('../controllers/feedbackController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all feedback
router.get('/', authenticateToken, getAllFeedback);

// Get feedback by ID
router.get('/:id', authenticateToken, getFeedbackById);

// Get feedback by report
router.get('/report/:reportId', authenticateToken, getFeedbackByReport);

// Get feedback by PRL
router.get('/prl/:prlId', authenticateToken, getFeedbackByPRL);

// Get feedback by faculty
router.get('/faculty/:faculty', authenticateToken, getFeedbackByFaculty);

// Create feedback (PRL only)
router.post('/', authenticateToken, authorizeRoles('prl'), createFeedback);

// Update feedback (PRL only)
router.put('/:id', authenticateToken, authorizeRoles('prl'), updateFeedback);

// Delete feedback (PRL only)
router.delete('/:id', authenticateToken, authorizeRoles('prl'), deleteFeedback);

// Search feedback
router.get('/search', authenticateToken, searchFeedback);

// Export feedback to Excel
router.get('/export/excel', authenticateToken, authorizeRoles('prl', 'pl'), exportFeedbackToExcel);

module.exports = router;
