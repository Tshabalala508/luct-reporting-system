const Course = require('../models/Course');
const xlsx = require('xlsx');

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.json(courses);
    } catch (error) {
        console.error('Get all courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        console.error('Get course by id error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getCoursesByFaculty = async (req, res) => {
    try {
        const { faculty } = req.params;
        const courses = await Course.findByFaculty(faculty);
        res.json(courses);
    } catch (error) {
        console.error('Get courses by faculty error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createCourse = async (req, res) => {
    try {
        const courseData = req.body;
        const courseId = await Course.create(courseData);
        res.status(201).json({ message: 'Course created successfully', courseId });
    } catch (error) {
        console.error('Create course error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const courseData = req.body;
        await Course.update(id, courseData);
        res.json({ message: 'Course updated successfully' });
    } catch (error) {
        console.error('Update course error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        await Course.delete(id);
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        console.error('Delete course error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const searchCourses = async (req, res) => {
    try {
        const { query } = req.query;
        const courses = await Course.search(query);
        res.json(courses);
    } catch (error) {
        console.error('Search courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const exportCoursesToExcel = async (req, res) => {
    try {
        const courses = await Course.findAll();

        const worksheet = xlsx.utils.json_to_sheet(courses);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Courses');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=courses.xlsx');
        res.send(buffer);
    } catch (error) {
        console.error('Export courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getAllCourses,
    getCourseById,
    getCoursesByFaculty,
    createCourse,
    updateCourse,
    deleteCourse,
    searchCourses,
    exportCoursesToExcel
};
