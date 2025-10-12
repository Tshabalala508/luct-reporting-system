const db = require('../config/database');

class Feedback {
    static findAll() {
        const stmt = db.prepare(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
        `);
        return stmt.all();
    }

    static findById(id) {
        const stmt = db.prepare(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE f.id = ?
        `);
        return stmt.get(id);
    }

    static findByReport(reportId) {
        const stmt = db.prepare(`
            SELECT f.*, u.full_name as prl_name
            FROM feedback f
            JOIN users u ON f.prl_id = u.id
            WHERE f.report_id = ?
        `);
        return stmt.all(reportId);
    }

    static findByPRL(prlId) {
        const stmt = db.prepare(`
            SELECT f.*, r.topic_taught, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE f.prl_id = ?
        `);
        return stmt.all(prlId);
    }

    static findByFaculty(faculty) {
        const stmt = db.prepare(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE co.faculty = ?
        `);
        return stmt.all(faculty);
    }

    static create(feedbackData) {
        const { report_id, prl_id, feedback_text } = feedbackData;
        const stmt = db.prepare(
            'INSERT INTO feedback (report_id, prl_id, feedback_text) VALUES (?, ?, ?)'
        );
        const result = stmt.run(report_id, prl_id, feedback_text);
        return result.lastInsertRowid;
    }

    static update(id, feedbackData) {
        const { feedback_text } = feedbackData;
        const stmt = db.prepare(
            'UPDATE feedback SET feedback_text = ? WHERE id = ?'
        );
        stmt.run(feedback_text, id);
    }

    static delete(id) {
        const stmt = db.prepare('DELETE FROM feedback WHERE id = ?');
        stmt.run(id);
    }

    static search(query) {
        const stmt = db.prepare(`
            SELECT f.*, r.topic_taught, u.full_name as prl_name, c.class_name, co.course_name
            FROM feedback f
            JOIN reports r ON f.report_id = r.id
            JOIN users u ON f.prl_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE u.full_name LIKE ? OR co.course_name LIKE ? OR c.class_name LIKE ? OR f.feedback_text LIKE ?
        `);
        return stmt.all(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`);
    }
}

module.exports = Feedback;
