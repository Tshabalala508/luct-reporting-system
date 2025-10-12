const db = require('../config/database');

class Course {
    static findAll() {
        const stmt = db.prepare('SELECT * FROM courses');
        return stmt.all();
    }

    static findById(id) {
        const stmt = db.prepare('SELECT * FROM courses WHERE id = ?');
        return stmt.get(id);
    }

    static findByFaculty(faculty) {
        const stmt = db.prepare('SELECT * FROM courses WHERE faculty = ?');
        return stmt.all(faculty);
    }

    static create(courseData) {
        const { course_name, course_code, faculty } = courseData;
        const stmt = db.prepare(
            'INSERT INTO courses (course_name, course_code, faculty) VALUES (?, ?, ?)'
        );
        const result = stmt.run(course_name, course_code, faculty);
        return result.lastInsertRowid;
    }

    static update(id, courseData) {
        const { course_name, course_code, faculty } = courseData;
        const stmt = db.prepare(
            'UPDATE courses SET course_name = ?, course_code = ?, faculty = ? WHERE id = ?'
        );
        stmt.run(course_name, course_code, faculty, id);
    }

    static delete(id) {
        const stmt = db.prepare('DELETE FROM courses WHERE id = ?');
        stmt.run(id);
    }

    static search(query) {
        const stmt = db.prepare(
            'SELECT * FROM courses WHERE course_name LIKE ? OR course_code LIKE ?'
        );
        return stmt.all(`%${query}%`, `%${query}%`);
    }
}

module.exports = Course;
