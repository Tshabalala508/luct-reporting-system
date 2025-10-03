const express = require('express');
const {
    createReport,
    getReport,
    getReportsByLecturer,
    getReportsByFaculty,
    updateReport,
    deleteReport,
    searchReports,
    exportReportsToExcel
} = require('../controllers/reportController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Create report (Lecturer only)
router.post('/', authenticateToken, authorizeRoles('lecturer'), createReport);

// Get single report
router.get('/:id', authenticateToken, getReport);

// Get reports by lecturer
router.get('/lecturer/:lecturerId', authenticateToken, getReportsByLecturer);

// Get reports by faculty (PRL, PL)
router.get('/faculty/:faculty', authenticateToken, authorizeRoles('prl', 'pl'), getReportsByFaculty);

// Update report (Lecturer only)
router.put('/:id', authenticateToken, authorizeRoles('lecturer'), updateReport);

// Delete report (Lecturer only)
router.delete('/:id', authenticateToken, authorizeRoles('lecturer'), deleteReport);

// Search reports
router.get('/search', authenticateToken, searchReports);

// Export reports to Excel
router.get('/export/excel', authenticateToken, authorizeRoles('prl', 'pl'), exportReportsToExcel);

module.exports = router;
