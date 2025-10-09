const pool = require('../config/database');

class Class {
    static async findAll() {
        const [rows] = await pool.execute(`
            SELECT c.*, co.course_name, co.course_code, u.full_name as lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
        `);
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.execute(`
            SELECT c.*, co.course_name, co.course_code, u.full_name as lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.id = ?
        `, [id]);
        return rows[0];
    }

    static async findByLecturer(lecturerId) {
        const [rows] = await pool.execute(`
            SELECT c.*, co.course_name, co.course_code, co.faculty, u.full_name as lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.lecturer_id = ?
        `, [lecturerId]);
        return rows;
    }

    static async findByCourse(courseId) {
        const [rows] = await pool.execute(`
            SELECT c.*, u.full_name as lecturer_name
            FROM classes c
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.course_id = ?
        `, [courseId]);
        return rows;
    }

    static async create(classData) {
        const { course_id, lecturer_id, venue, scheduled_time, class_name } = classData;
        const [result] = await pool.execute(
            'INSERT INTO classes (course_id, lecturer_id, venue, scheduled_time, class_name) VALUES (?, ?, ?, ?, ?)',
            [course_id, lecturer_id, venue, scheduled_time, class_name]
        );
        return result.insertId;
    }

    static async update(id, classData) {
        const { course_id, lecturer_id, venue, scheduled_time, class_name } = classData;
        await pool.execute(
            'UPDATE classes SET course_id = ?, lecturer_id = ?, venue = ?, scheduled_time = ?, class_name = ? WHERE id = ?',
            [course_id, lecturer_id, venue, scheduled_time, class_name, id]
        );
    }

    static async delete(id) {
        await pool.execute('DELETE FROM classes WHERE id = ?', [id]);
    }

    static async search(query) {
        const [rows] = await pool.execute(`
            SELECT c.*, co.course_name, co.course_code, u.full_name as lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.class_name LIKE ? OR co.course_name LIKE ? OR co.course_code LIKE ? OR u.full_name LIKE ?
        `, [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`]);
        return rows;
    }
}

module.exports = Class;
