const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function updatePassword() {
    const dbConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'luct_reporting_system'
    };

    try {
        const connection = await mysql.createConnection(dbConfig);

        // Hash a simple password
        const hashedPassword = await bcrypt.hash('password123', 10);

        // Update lecturer1 password
        await connection.execute(
            'UPDATE users SET password = ? WHERE email = ?',
            [hashedPassword, 'lecturer1@luct.edu']
        );

        console.log('Password updated successfully for lecturer1@luct.edu');
        console.log('Login credentials:');
        console.log('Email: lecturer1@luct.edu');
        console.log('Password: password123');

        await connection.end();
    } catch (error) {
        console.error('Error updating password:', error.message);
    }
}

updatePassword();
