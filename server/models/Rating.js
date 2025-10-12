const db = require('../config/database');

class Rating {
    static findAll() {
        const stmt = db.prepare(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
        `);
        return stmt.all();
    }

    static findById(id) {
        const stmt = db.prepare(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE r.id = ?
        `);
        return stmt.get(id);
    }

    static findByLecturer(lecturerId) {
        const stmt = db.prepare(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE c.lecturer_id = ?
        `);
        return stmt.all(lecturerId);
    }

    static findByStudent(studentId) {
        const stmt = db.prepare(`
            SELECT r.*, c.class_name, co.course_name, u.full_name as lecturer_name
            FROM ratings r
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE r.student_id = ?
        `);
        return stmt.all(studentId);
    }

    static findByFaculty(faculty) {
        const stmt = db.prepare(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE co.faculty = ?
        `);
        return stmt.all(faculty);
    }

    static create(ratingData) {
        const { student_id, class_id, rating, comments } = ratingData;
        const stmt = db.prepare(
            'INSERT INTO ratings (student_id, class_id, rating, comments) VALUES (?, ?, ?, ?)'
        );
        const result = stmt.run(student_id, class_id, rating, comments);
        return result.lastInsertRowid;
    }

    static update(id, ratingData) {
        const { rating, comments } = ratingData;
        const stmt = db.prepare(
            'UPDATE ratings SET rating = ?, comments = ? WHERE id = ?'
        );
        stmt.run(rating, comments, id);
    }

    static delete(id) {
        const stmt = db.prepare('DELETE FROM ratings WHERE id = ?');
        stmt.run(id);
    }

    static search(query) {
        const stmt = db.prepare(`
            SELECT r.*, u.full_name as student_name, c.class_name, co.course_name
            FROM ratings r
            JOIN users u ON r.student_id = u.id
            JOIN classes c ON r.class_id = c.id
            JOIN courses co ON c.course_id = co.id
            WHERE u.full_name LIKE ? OR co.course_name LIKE ? OR c.class_name LIKE ?
        `);
        return stmt.all(`%${query}%`, `%${query}%`, `%${query}%`);
    }
}

module.exports = Rating;
