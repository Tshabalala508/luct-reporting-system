const pool = require('../config/database');

class User {
    static async findByEmail(email) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(userData) {
        const { email, password, full_name, role, faculty = null } = userData;
        const [result] = await pool.execute(
            'INSERT INTO users (email, password, full_name, role, faculty) VALUES (?, ?, ?, ?, ?)',
            [email, password, full_name, role, faculty]
        );
        return result.insertId;
    }

    static async findAllByRole(role) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = ?', [role]);
        return rows;
    }

    static async findLecturersByFaculty(faculty) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = "lecturer" AND faculty = ?', [faculty]);
        return rows;
    }

    static async findByRole(role) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = ?', [role]);
        return rows;
    }

    static async findAllLecturers() {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = "lecturer"');
        return rows;
    }

    static async findAllPRLs() {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = "prl"');
        return rows;
    }

    static async findAllPLs() {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = "pl"');
        return rows;
    }

    static async findAllStudents() {
        const [rows] = await pool.execute('SELECT * FROM users WHERE role = "student"');
        return rows;
    }

    static async update(id, userData) {
        const { email, password, full_name, role, faculty } = userData;
        const [result] = await pool.execute(
            'UPDATE users SET email = ?, password = ?, full_name = ?, role = ?, faculty = ? WHERE id = ?',
            [email, password, full_name, role, faculty, id]
        );
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    static async search(query) {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE full_name LIKE ? OR email LIKE ?',
            [`%${query}%`, `%${query}%`]
        );
        return rows;
    }
}

module.exports = User;
