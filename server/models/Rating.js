const pool = require('../config/database');

class Rating {
    static async findAll() {
        const [rows] = await pool.execute(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
        `);
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.execute(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE r.id = ?
        `, [id]);
        return rows[0];
    }

    static async findByLecturer(lecturerId) {
        const [rows] = await pool.execute(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE c.lecturer_id = ?
        `, [lecturerId]);
        return rows;
    }

    static async findByStudent(studentId) {
        const [rows] = await pool.execute(`
            SELECT r.*, c.class_name, co.course_name, u.full_name as lecturer_name
            FROM ratings r
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE r.student_id = ?
        `, [studentId]);
        return rows;
    }

    static async findByFaculty(faculty) {
        const [rows] = await pool.execute(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE co.faculty = ?
        `, [faculty]);
        return rows;
    }

    static async create(ratingData) {
        const { student_id, class_id, rating, comments } = ratingData;
        const [result] = await pool.execute(
            'INSERT INTO ratings (student_id, class_id, rating, comments) VALUES (?, ?, ?, ?)',
            [student_id, class_id, rating, comments]
        );
        return result.insertId;
    }

    static async update(id, ratingData) {
        const { rating, comments } = ratingData;
        await pool.execute(
            'UPDATE ratings SET rating = ?, comments = ? WHERE id = ?',
            [rating, comments, id]
        );
    }

    static async delete(id) {
        await pool.execute('DELETE FROM ratings WHERE id = ?', [id]);
    }

    static async search(query) {
        const [rows] = await pool.execute(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE u.full_name LIKE ? OR co.course_name LIKE ? OR c.class_name LIKE ?
        `, [`%${query}%`, `%${query}%`, `%${query}%`]);
        return rows;
    }
}

module.exports = Rating;
