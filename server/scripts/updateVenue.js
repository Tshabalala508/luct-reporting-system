const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateVenue() {
    const dbConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'luct_reporting_system'
    };

    try {
        const connection = await mysql.createConnection(dbConfig);

        await connection.execute(
            "UPDATE classes SET venue = CONCAT('Room ', id) WHERE venue IS NULL OR venue = ''"
        );

        console.log('Venue updated successfully');

        await connection.end();
    } catch (error) {
        console.error('Error updating venue:', error.message);
    }
}

updateVenue();
