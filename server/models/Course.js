const pool = require('../config/database');

class Course {
    static async findAll() {
        const [rows] = await pool.execute('SELECT * FROM courses');
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.execute('SELECT * FROM courses WHERE id = ?', [id]);
        return rows[0];
    }

    static async findByFaculty(faculty) {
        const [rows] = await pool.execute('SELECT * FROM courses WHERE faculty = ?', [faculty]);
        return rows;
    }

    static async create(courseData) {
        const { course_name, course_code, faculty } = courseData;
        const [result] = await pool.execute(
            'INSERT INTO courses (course_name, course_code, faculty) VALUES (?, ?, ?)',
            [course_name, course_code, faculty]
        );
        return result.insertId;
    }

    static async update(id, courseData) {
        const { course_name, course_code, faculty } = courseData;
        await pool.execute(
            'UPDATE courses SET course_name = ?, course_code = ?, faculty = ? WHERE id = ?',
            [course_name, course_code, faculty, id]
        );
    }

    static async delete(id) {
        await pool.execute('DELETE FROM courses WHERE id = ?', [id]);
    }

    static async search(query) {
        const [rows] = await pool.execute(
            'SELECT * FROM courses WHERE course_name LIKE ? OR course_code LIKE ?',
            [`%${query}%`, `%${query}%`]
        );
        return rows;
    }
}

module.exports = Course;
