const db = require('../config/database');

class Class {
    // 🔹 Fetch all classes with lecturer & course info
    static findAll() {
        const stmt = db.prepare(`
            SELECT 
                c.id,
                c.class_name,
                c.day_of_week,
                c.semester,
                c.venue,
                c.scheduled_time,
                co.course_name,
                co.course_code,
                u.full_name AS lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            ORDER BY c.day_of_week, c.scheduled_time
        `);
        return stmt.all();
    }

    // 🔹 Find one class by ID
    static findById(id) {
        const stmt = db.prepare(`
            SELECT 
                c.*,
                co.course_name,
                co.course_code,
                u.full_name AS lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.id = ?
        `);
        return stmt.get(id);
    }

    // 🔹 Find classes by lecturer
    static findByLecturer(lecturerId) {
        const stmt = db.prepare(`
            SELECT 
                c.*,
                co.course_name,
                co.course_code,
                co.faculty,
                u.full_name AS lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.lecturer_id = ?
            ORDER BY c.day_of_week, c.scheduled_time
        `);
        return stmt.all(lecturerId);
    }

    // 🔹 Find classes by course
    static findByCourse(courseId) {
        const stmt = db.prepare(`
            SELECT 
                c.*,
                u.full_name AS lecturer_name
            FROM classes c
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.course_id = ?
            ORDER BY c.day_of_week, c.scheduled_time
        `);
        return stmt.all(courseId);
    }

    // 🔹 Create new class
    static create(classData) {
        const { 
            course_id, 
            lecturer_id, 
            venue, 
            scheduled_time, 
            class_name, 
            day_of_week, 
            semester 
        } = classData;

        const stmt = db.prepare(`
            INSERT INTO classes 
            (course_id, lecturer_id, venue, scheduled_time, class_name, day_of_week, semester, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
        `);
        const result = stmt.run(course_id, lecturer_id, venue, scheduled_time, class_name, day_of_week, semester);
        return result.lastInsertRowid;
    }

    // 🔹 Update existing class
    static update(id, classData) {
        const { 
            course_id, 
            lecturer_id, 
            venue, 
            scheduled_time, 
            class_name, 
            day_of_week, 
            semester 
        } = classData;

        const stmt = db.prepare(`
            UPDATE classes 
            SET course_id = ?, lecturer_id = ?, venue = ?, scheduled_time = ?, 
                class_name = ?, day_of_week = ?, semester = ? 
            WHERE id = ?
        `);
        stmt.run(course_id, lecturer_id, venue, scheduled_time, class_name, day_of_week, semester, id);
    }

    // 🔹 Delete class
    static delete(id) {
        const stmt = db.prepare('DELETE FROM classes WHERE id = ?');
        stmt.run(id);
    }

    // 🔹 Search for classes by keyword
    static search(query) {
        const stmt = db.prepare(`
            SELECT 
                c.*, 
                co.course_name, 
                co.course_code, 
                u.full_name AS lecturer_name
            FROM classes c
            JOIN courses co ON c.course_id = co.id
            JOIN users u ON c.lecturer_id = u.id
            WHERE c.class_name LIKE ? 
               OR co.course_name LIKE ? 
               OR co.course_code LIKE ? 
               OR u.full_name LIKE ?
        `);
        return stmt.all(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`);
    }
}

module.exports = Class;
