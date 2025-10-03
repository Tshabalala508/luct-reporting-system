const pool = require('../config/database');

class Feedback {
    static async findAll() {
        const [rows] = await pool.execute(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
        `);
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.execute(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE f.id = ?
        `, [id]);
        return rows[0];
    }

    static async findByReport(reportId) {
        const [rows] = await pool.execute(`
            SELECT f.*, u.full_name as prl_name
            FROM feedback f
            JOIN users u ON f.prl_id = u.id
            WHERE f.report_id = ?
        `, [reportId]);
        return rows;
    }

    static async findByPRL(prlId) {
        const [rows] = await pool.execute(`
            SELECT f.*, r.topic_taught, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE f.prl_id = ?
        `, [prlId]);
        return rows;
    }

    static async findByFaculty(faculty) {
        const [rows] = await pool.execute(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE co.faculty = ?
        `, [faculty]);
        return rows;
    }

    static async create(feedbackData) {
        const { report_id, prl_id, feedback_text } = feedbackData;
        const [result] = await pool.execute(
            'INSERT INTO feedback (report_id, prl_id, feedback_text) VALUES (?, ?, ?)',
            [report_id, prl_id, feedback_text]
        );
        return result.insertId;
    }

    static async update(id, feedbackData) {
        const { feedback_text } = feedbackData;
        await pool.execute(
            'UPDATE feedback SET feedback_text = ? WHERE id = ?',
            [feedback_text, id]
        );
    }

    static async delete(id) {
        await pool.execute('DELETE FROM feedback WHERE id = ?', [id]);
    }

    static async search(query) {
        const [rows] = await pool.execute(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE u.full_name LIKE ? OR co.course_name LIKE ? OR c.class_name LIKE ? OR f.feedback_text LIKE ?
        `, [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`]);
        return rows;
    }
}

module.exports = Feedback;
