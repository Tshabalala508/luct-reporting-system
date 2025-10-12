const db = require('../config/database');

class User {
    static findByEmail(email) {
        const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
        return stmt.get(email);
    }

    static findById(id) {
        const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
        return stmt.get(id);
    }

    static create(userData) {
        const { email, password, full_name, role, faculty = null } = userData;
        const stmt = db.prepare(
            'INSERT INTO users (email, password, full_name, role, faculty) VALUES (?, ?, ?, ?, ?)'
        );
        const result = stmt.run(email, password, full_name, role, faculty);
        return result.lastInsertRowid;
    }

    static findAllByRole(role) {
        const stmt = db.prepare('SELECT * FROM users WHERE role = ?');
        return stmt.all(role);
    }

    static findLecturersByFaculty(faculty) {
        const stmt = db.prepare('SELECT * FROM users WHERE role = "lecturer" AND faculty = ?');
        return stmt.all(faculty);
    }

    static findByRole(role) {
        const stmt = db.prepare('SELECT * FROM users WHERE role = ?');
        return stmt.all(role);
    }

    static findAllLecturers() {
        const stmt = db.prepare('SELECT * FROM users WHERE role = "lecturer"');
        return stmt.all();
    }

    static findAllPRLs() {
        const stmt = db.prepare('SELECT * FROM users WHERE role = "prl"');
        return stmt.all();
    }

    static findAllPLs() {
        const stmt = db.prepare('SELECT * FROM users WHERE role = "pl"');
        return stmt.all();
    }

    static findAllStudents() {
        const stmt = db.prepare('SELECT * FROM users WHERE role = "student"');
        return stmt.all();
    }

    static update(id, userData) {
        const { email, password, full_name, role, faculty } = userData;
        const stmt = db.prepare(
            'UPDATE users SET email = ?, password = ?, full_name = ?, role = ?, faculty = ? WHERE id = ?'
        );
        const result = stmt.run(email, password, full_name, role, faculty, id);
        return result.changes > 0;
    }

    static delete(id) {
        const stmt = db.prepare('DELETE FROM users WHERE id = ?');
        const result = stmt.run(id);
        return result.changes > 0;
    }

    static search(query) {
        const stmt = db.prepare(
            'SELECT * FROM users WHERE full_name LIKE ? OR email LIKE ?'
        );
        return stmt.all(`%${query}%`, `%${query}%`);
    }
}

module.exports = User;
