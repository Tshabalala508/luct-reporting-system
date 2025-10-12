const db = require('../config/database');

class Report {
    static create(reportData) {
        const {
            class_id,
            week_of_reporting,
            date_of_lecture,
            topic_taught,
            learning_outcomes,
            lecturer_recommendations,
            actual_students_present,
            total_registered_students
        } = reportData;

        const stmt = db.prepare(
            `INSERT INTO reports (
                class_id, week_of_reporting, date_of_lecture, topic_taught,
                learning_outcomes, lecturer_recommendations, actual_students_present,
                total_registered_students
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        );
        const result = stmt.run(
            class_id, week_of_reporting, date_of_lecture, topic_taught,
            learning_outcomes, lecturer_recommendations, actual_students_present,
            total_registered_students
        );
        return result.lastInsertRowid;
    }

    static findById(id) {
        const stmt = db.prepare(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, u.full_name as lecturer_name
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             JOIN users u ON c.lecturer_id = u.id
             WHERE r.id = ?`
        );
        return stmt.get(id);
    }

    static findByLecturer(lecturerId) {
        const stmt = db.prepare(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, c.venue
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             WHERE c.lecturer_id = ?`
        );
        return stmt.all(lecturerId);
    }

    static findByFaculty(faculty) {
        const stmt = db.prepare(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, u.full_name as lecturer_name, c.venue
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             JOIN users u ON c.lecturer_id = u.id
             WHERE co.faculty = ?`
        );
        return stmt.all(faculty);
    }

    static update(id, reportData) {
        const {
            week_of_reporting,
            date_of_lecture,
            topic_taught,
            learning_outcomes,
            lecturer_recommendations,
            actual_students_present,
            total_registered_students
        } = reportData;

        const stmt = db.prepare(
            `UPDATE reports SET
                week_of_reporting = ?, date_of_lecture = ?, topic_taught = ?,
                learning_outcomes = ?, lecturer_recommendations = ?,
                actual_students_present = ?, total_registered_students = ?
             WHERE id = ?`
        );
        stmt.run(
            week_of_reporting, date_of_lecture, topic_taught,
            learning_outcomes, lecturer_recommendations,
            actual_students_present, total_registered_students, id
        );
    }

    static delete(id) {
        const stmt = db.prepare('DELETE FROM reports WHERE id = ?');
        stmt.run(id);
    }

    static search(query, faculty = null) {
        let sql = `
            SELECT r.*, c.class_name, co.course_name, co.course_code, u.full_name as lecturer_name, c.venue
            FROM reports r
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE (r.topic_taught LIKE ? OR co.course_name LIKE ? OR co.course_code LIKE ? OR u.full_name LIKE ?)
        `;
        let params = [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`];

        if (faculty) {
            sql += ' AND co.faculty = ?';
            params.push(faculty);
        }

        const stmt = db.prepare(sql);
        return stmt.all(...params);
    }
}

module.exports = Report;
