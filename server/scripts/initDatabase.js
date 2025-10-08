const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDatabase() {
    const dbConfigNoDB = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        multipleStatements: true
    };

    const dbConfigWithDB = {
        ...dbConfigNoDB,
        database: process.env.DB_NAME || 'luct_reporting_system'
    };

    try {
        console.log('Connecting to MySQL...');
        const connection = await mysql.createConnection(dbConfigNoDB);

        // Create database if not exists
        console.log('Creating database if not exists...');
        await connection.query('CREATE DATABASE IF NOT EXISTS luct_reporting_system');
        await connection.end();

        // Connect to the database
        console.log('Connecting to the database...');
        const dbConnection = await mysql.createConnection(dbConfigWithDB);

        console.log('Reading schema.sql...');
        const schemaPath = path.join(__dirname, '../../database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Split schema into statements and execute each one
        const statements = schema.split(';').map(s => s.trim()).filter(s => s && !s.startsWith('--'));

        console.log('Executing schema statements...');
        for (const statement of statements) {
            if (statement) {
                await dbConnection.query(statement);
            }
        }

        console.log('Database initialized successfully!');

        // Insert sample data
        console.log('Inserting sample data...');
        const sampleDataQueries = [
            // Insert sample users
            `INSERT IGNORE INTO users (email, password, full_name, role, faculty) VALUES
            ('lecturer1@luct.edu', '$2b$10$hashedpassword1', 'Dr. John Smith', 'lecturer', 'Engineering'),
            ('lecturer2@luct.edu', '$2b$10$hashedpassword2', 'Prof. Sarah Johnson', 'lecturer', 'Business'),
            ('student1@luct.edu', '$2b$10$hashedpassword3', 'Alice Brown', 'student', 'Engineering'),
            ('student2@luct.edu', '$2b$10$hashedpassword4', 'Bob Wilson', 'student', 'Business'),
            ('prl1@luct.edu', '$2b$10$hashedpassword5', 'Dr. Michael Davis', 'prl', 'Engineering'),
            ('pl1@luct.edu', '$2b$10$hashedpassword6', 'Prof. Emily Chen', 'pl', 'Engineering')`,

            // Insert sample courses
            `INSERT IGNORE INTO courses (course_name, course_code, faculty) VALUES
            ('Introduction to Programming', 'CS101', 'Engineering'),
            ('Business Management', 'BM201', 'Business'),
            ('Data Structures', 'CS202', 'Engineering'),
            ('Marketing Principles', 'BM301', 'Business')`,

            // Insert sample classes
            `INSERT IGNORE INTO classes (class_name, course_id, lecturer_id, venue, scheduled_time) VALUES
            ('CS101-A', 1, 1, 'Room 101', '09:00:00'),
            ('CS101-B', 1, 1, 'Room 102', '14:00:00'),
            ('BM201-A', 2, 2, 'Room 201', '10:00:00'),
            ('CS202-A', 3, 1, 'Lab 1', '11:00:00'),
            ('BM301-A', 4, 2, 'Room 301', '13:00:00')`,

            // Insert sample reports
            `INSERT IGNORE INTO reports (class_id, week_of_reporting, date_of_lecture, topic_taught, learning_outcomes, lecturer_recommendations, actual_students_present, total_registered_students) VALUES
            (1, 1, '2023-09-01', 'Introduction to Programming', 'Students learned basic programming concepts', 'More practice exercises needed', 25, 30),
            (1, 2, '2023-09-08', 'Variables and Data Types', 'Understanding of data types', 'Review session helpful', 28, 30),
            (2, 1, '2023-09-02', 'Business Fundamentals', 'Basic business concepts covered', 'Group discussions effective', 20, 25),
            (3, 1, '2023-09-03', 'Data Structures Basics', 'Arrays and linked lists introduced', 'Lab session was productive', 15, 20),
            (4, 1, '2023-09-04', 'Marketing Strategies', 'Marketing mix discussed', 'Case studies engaging', 22, 25)`
        ];

        for (const query of sampleDataQueries) {
            try {
                await dbConnection.query(query);
            } catch (error) {
                console.warn('Warning inserting sample data:', error.message);
            }
        }

        console.log('Sample data inserted successfully!');
        await dbConnection.end();

        // Test connection to the database
        console.log('Testing connection to the database...');
        const testConnection = await mysql.createConnection(dbConfigWithDB);
        await testConnection.execute('SELECT 1');
        await testConnection.end();
        console.log('Database connection test successful!');
    } catch (error) {
        console.error('Error initializing database:', error.message);
        process.exit(1);
    }
}

initDatabase();
