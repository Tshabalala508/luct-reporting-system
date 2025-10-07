const Rating = require('../models/Rating');
const xlsx = require('xlsx');

const getAllRatings = async (req, res) => {
    try {
        const ratings = await Rating.findAll();
        res.json(ratings);
    } catch (error) {
        console.error('Get all ratings error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getRatingById = async (req, res) => {
    try {
        const { id } = req.params;
        const rating = await Rating.findById(id);
        if (!rating) {
            return res.status(404).json({ error: 'Rating not found' });
        }
        res.json(rating);
    } catch (error) {
        console.error('Get rating by id error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getRatingsByLecturer = async (req, res) => {
    try {
        const { lecturerId } = req.params;
        const ratings = await Rating.findByLecturer(lecturerId);
        res.json(ratings);
    } catch (error) {
        console.error('Get ratings by lecturer error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getRatingsByStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const ratings = await Rating.findByStudent(studentId);
        res.json(ratings);
    } catch (error) {
        console.error('Get ratings by student error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getRatingsByFaculty = async (req, res) => {
    try {
        const { faculty } = req.params;
        const ratings = await Rating.findByFaculty(faculty);
        res.json(ratings);
    } catch (error) {
        console.error('Get ratings by faculty error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createRating = async (req, res) => {
    try {
        const ratingData = req.body;
        const ratingId = await Rating.create(ratingData);
        res.status(201).json({ message: 'Rating created successfully', ratingId });
    } catch (error) {
        console.error('Create rating error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateRating = async (req, res) => {
    try {
        const { id } = req.params;
        const ratingData = req.body;
        await Rating.update(id, ratingData);
        res.json({ message: 'Rating updated successfully' });
    } catch (error) {
        console.error('Update rating error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteRating = async (req, res) => {
    try {
        const { id } = req.params;
        await Rating.delete(id);
        res.json({ message: 'Rating deleted successfully' });
    } catch (error) {
        console.error('Delete rating error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const searchRatings = async (req, res) => {
    try {
        const { query } = req.query;
        const ratings = await Rating.search(query);
        res.json(ratings);
    } catch (error) {
        console.error('Search ratings error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const exportRatingsToExcel = async (req, res) => {
    try {
        const { faculty } = req.query;
        const ratings = faculty ? await Rating.findByFaculty(faculty) : await Rating.findAll();

        const worksheet = xlsx.utils.json_to_sheet(ratings);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Ratings');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=ratings.xlsx');
        res.send(buffer);
    } catch (error) {
        console.error('Export ratings error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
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
};
