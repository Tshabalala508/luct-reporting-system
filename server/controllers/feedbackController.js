const Feedback = require('../models/Feedback');
const xlsx = require('xlsx');

const getAllFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findAll();
        res.json(feedback);
    } catch (error) {
        console.error('Get all feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getFeedbackById = async (req, res) => {
    try {
        const { id } = req.params;
        const feedback = await Feedback.findById(id);
        if (!feedback) {
            return res.status(404).json({ error: 'Feedback not found' });
        }
        res.json(feedback);
    } catch (error) {
        console.error('Get feedback by id error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getFeedbackByReport = async (req, res) => {
    try {
        const { reportId } = req.params;
        const feedback = await Feedback.findByReport(reportId);
        res.json(feedback);
    } catch (error) {
        console.error('Get feedback by report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getFeedbackByPRL = async (req, res) => {
    try {
        const { prlId } = req.params;
        const feedback = await Feedback.findByPRL(prlId);
        res.json(feedback);
    } catch (error) {
        console.error('Get feedback by PRL error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getFeedbackByFaculty = async (req, res) => {
    try {
        const { faculty } = req.params;
        const feedback = await Feedback.findByFaculty(faculty);
        res.json(feedback);
    } catch (error) {
        console.error('Get feedback by faculty error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createFeedback = async (req, res) => {
    try {
        const feedbackData = req.body;
        const feedbackId = await Feedback.create(feedbackData);
        res.status(201).json({ message: 'Feedback created successfully', feedbackId });
    } catch (error) {
        console.error('Create feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateFeedback = async (req, res) => {
    try {
        const { id } = req.params;
        const feedbackData = req.body;
        await Feedback.update(id, feedbackData);
        res.json({ message: 'Feedback updated successfully' });
    } catch (error) {
        console.error('Update feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteFeedback = async (req, res) => {
    try {
        const { id } = req.params;
        await Feedback.delete(id);
        res.json({ message: 'Feedback deleted successfully' });
    } catch (error) {
        console.error('Delete feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const searchFeedback = async (req, res) => {
    try {
        const { query } = req.query;
        const feedback = await Feedback.search(query);
        res.json(feedback);
    } catch (error) {
        console.error('Search feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const exportFeedbackToExcel = async (req, res) => {
    try {
        const { faculty } = req.query;
        const feedback = faculty ? await Feedback.findByFaculty(faculty) : await Feedback.findAll();

        const worksheet = xlsx.utils.json_to_sheet(feedback);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Feedback');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=feedback.xlsx');
        res.send(buffer);
    } catch (error) {
        console.error('Export feedback error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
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
};
