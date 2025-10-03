const pool = require('../config/database');

class Report {
    static async create(reportData) {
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

        const [result] = await pool.execute(
            `INSERT INTO reports (
                class_id, week_of_reporting, date_of_lecture, topic_taught,
                learning_outcomes, lecturer_recommendations, actual_students_present,
                total_registered_students
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                class_id, week_of_reporting, date_of_lecture, topic_taught,
                learning_outcomes, lecturer_recommendations, actual_students_present,
                total_registered_students
            ]
        );
        return result.insertId;
    }

    static async findById(id) {
        const [rows] = await pool.execute(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, u.full_name as lecturer_name
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             JOIN users u ON c.lecturer_id = u.id
             WHERE r.id = ?`,
            [id]
        );
        return rows[0];
    }

    static async findByLecturer(lecturerId) {
        const [rows] = await pool.execute(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, c.venue
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             WHERE c.lecturer_id = ?`,
            [lecturerId]
        );
        return rows;
    }

    static async findByFaculty(faculty) {
        const [rows] = await pool.execute(
            `SELECT r.*, c.class_name, co.course_name, co.course_code, u.full_name as lecturer_name, c.venue
             FROM reports r
             JOIN classes c ON r.class_id = c.id
             JOIN courses co ON c.course_id = co.id
             JOIN users u ON c.lecturer_id = u.id
             WHERE co.faculty = ?`,
            [faculty]
        );
        return rows;
    }

    static async update(id, reportData) {
        const {
            week_of_reporting,
            date_of_lecture,
            topic_taught,
            learning_outcomes,
            lecturer_recommendations,
            actual_students_present,
            total_registered_students
        } = reportData;

        await pool.execute(
            `UPDATE reports SET
                week_of_reporting = ?, date_of_lecture = ?, topic_taught = ?,
                learning_outcomes = ?, lecturer_recommendations = ?,
                actual_students_present = ?, total_registered_students = ?
             WHERE id = ?`,
            [
                week_of_reporting, date_of_lecture, topic_taught,
                learning_outcomes, lecturer_recommendations,
                actual_students_present, total_registered_students, id
            ]
        );
    }

    static async delete(id) {
        await pool.execute('DELETE FROM reports WHERE id = ?', [id]);
    }

    static async search(query, faculty = null) {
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

        const [rows] = await pool.execute(sql, params);
        return rows;
    }
}

module.exports = Report;
