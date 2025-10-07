const Class = require('../models/Class');
const xlsx = require('xlsx');

const getAllClasses = async (req, res) => {
    try {
        const classes = await Class.findAll();
        res.json(classes);
    } catch (error) {
        console.error('Get all classes error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getClassById = async (req, res) => {
    try {
        const { id } = req.params;
        const classData = await Class.findById(id);
        if (!classData) {
            return res.status(404).json({ error: 'Class not found' });
        }
        res.json(classData);
    } catch (error) {
        console.error('Get class by id error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getClassesByLecturer = async (req, res) => {
    try {
        const { lecturerId } = req.params;
        const classes = await Class.findByLecturer(lecturerId);
        res.json(classes);
    } catch (error) {
        console.error('Get classes by lecturer error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getClassesByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const classes = await Class.findByCourse(courseId);
        res.json(classes);
    } catch (error) {
        console.error('Get classes by course error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createClass = async (req, res) => {
    try {
        const classData = req.body;
        const classId = await Class.create(classData);
        res.status(201).json({ message: 'Class created successfully', classId });
    } catch (error) {
        console.error('Create class error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateClass = async (req, res) => {
    try {
        const { id } = req.params;
        const classData = req.body;
        await Class.update(id, classData);
        res.json({ message: 'Class updated successfully' });
    } catch (error) {
        console.error('Update class error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteClass = async (req, res) => {
    try {
        const { id } = req.params;
        await Class.delete(id);
        res.json({ message: 'Class deleted successfully' });
    } catch (error) {
        console.error('Delete class error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const searchClasses = async (req, res) => {
    try {
        const { query } = req.query;
        const classes = await Class.search(query);
        res.json(classes);
    } catch (error) {
        console.error('Search classes error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const exportClassesToExcel = async (req, res) => {
    try {
        const classes = await Class.findAll();

        const worksheet = xlsx.utils.json_to_sheet(classes);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Classes');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=classes.xlsx');
        res.send(buffer);
    } catch (error) {
        console.error('Export classes error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getAllClasses,
    getClassById,
    getClassesByLecturer,
    getClassesByCourse,
    createClass,
    updateClass,
    deleteClass,
    searchClasses,
    exportClassesToExcel
};
