const Report = require('../models/Report');
const User = require('../models/User');
const xlsx = require('xlsx');

const createReport = async (req, res) => {
    try {
        const reportData = req.body;
        const reportId = await Report.create(reportData);
        res.status(201).json({ message: 'Report created successfully', reportId });
    } catch (error) {
        console.error('Create report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getReport = async (req, res) => {
    try {
        const { id } = req.params;
        const report = await Report.findById(id);
        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }
        res.json(report);
    } catch (error) {
        console.error('Get report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getReportsByLecturer = async (req, res) => {
    try {
        const { lecturerId } = req.params;
        const user = req.user;

        // Lecturers can only view their own reports
        if (user.role === 'lecturer' && user.id != lecturerId) {
            return res.status(403).json({ error: 'Access denied' });
        }

        console.log(`Fetching reports for lecturer ID: ${lecturerId} by user ${user.id} (${user.role})`);
        const reports = await Report.findByLecturer(lecturerId);
        console.log(`Found ${reports.length} reports`);
        res.json(reports);
    } catch (error) {
        console.error('Get reports by lecturer error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getReportsByFaculty = async (req, res) => {
    try {
        const { faculty } = req.params;
        const reports = await Report.findByFaculty(faculty);
        res.json(reports);
    } catch (error) {
        console.error('Get reports by faculty error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateReport = async (req, res) => {
    try {
        const { id } = req.params;
        const reportData = req.body;
        await Report.update(id, reportData);
        res.json({ message: 'Report updated successfully' });
    } catch (error) {
        console.error('Update report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteReport = async (req, res) => {
    try {
        const { id } = req.params;
        await Report.delete(id);
        res.json({ message: 'Report deleted successfully' });
    } catch (error) {
        console.error('Delete report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const searchReports = async (req, res) => {
    try {
        const { query, faculty } = req.query;
        const reports = await Report.search(query, faculty);
        res.json(reports);
    } catch (error) {
        console.error('Search reports error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const exportReportsToExcel = async (req, res) => {
    try {
        const { faculty } = req.query;
        const reports = await Report.findByFaculty(faculty);

        const worksheet = xlsx.utils.json_to_sheet(reports);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Reports');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=reports.xlsx');
        res.send(buffer);
    } catch (error) {
        console.error('Export reports error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    createReport,
    getReport,
    getReportsByLecturer,
    getReportsByFaculty,
    updateReport,
    deleteReport,
    searchReports,
    exportReportsToExcel
};
