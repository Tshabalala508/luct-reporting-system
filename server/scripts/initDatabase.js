const fs = require('fs');
const path = require('path');
const db = require('../config/database');

function initDatabase() {
    try {
        console.log('Opening SQLite database...');

        console.log('Reading schema.sql...');
        const schemaPath = path.join(__dirname, '../../database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log('Executing schema...');
        db.exec(schema);

        console.log('Database initialized successfully!');

        // Clear existing sample data to ensure fresh insertion with sequential IDs
        console.log('Clearing existing sample data...');
        db.exec('DELETE FROM feedback');
        db.exec('DELETE FROM ratings');
        db.exec('DELETE FROM reports');
        db.exec('DELETE FROM program_leader_assignments');
        db.exec('DELETE FROM classes');
        db.exec('DELETE FROM courses');
        db.exec('DELETE FROM users');
        db.exec('VACUUM');  // Reclaim space and reset auto-increment

        // Insert sample data
        console.log('Inserting sample data...');
        const bcrypt = require('bcryptjs');

        const hashLecturer123 = bcrypt.hashSync('lecturer123', 10);
        const hashStudent123 = bcrypt.hashSync('student123', 10);
        const hashPRL123 = bcrypt.hashSync('prl123', 10);
        const hashPL123 = bcrypt.hashSync('pl123', 10);

        // Insert sample users and get IDs
        const insertUser = db.prepare(`INSERT INTO users (email, password, full_name, role, faculty, created_at) VALUES (?, ?, ?, ?, ?, datetime('now'))`);
        const lecturer1 = insertUser.run('lecturer1@luct.edu', hashLecturer123, 'Dr. John Smith', 'lecturer', 'Engineering');
        const lecturer2 = insertUser.run('lecturer2@luct.edu', hashLecturer123, 'Prof. Sarah Johnson', 'lecturer', 'Business');
        const student1 = insertUser.run('student1@luct.edu', hashStudent123, 'Alice Brown', 'student', 'Engineering');
        const student2 = insertUser.run('student2@luct.edu', hashStudent123, 'Bob Wilson', 'student', 'Business');
        const prl1 = insertUser.run('prl1@luct.edu', hashPRL123, 'Dr. Michael Davis', 'prl', 'Engineering');
        const pl1 = insertUser.run('pl1@luct.edu', hashPL123, 'Prof. Emily Chen', 'pl', 'Engineering');

        const lecturer1Id = lecturer1.lastInsertRowid;
        const lecturer2Id = lecturer2.lastInsertRowid;

        // Insert sample courses and get IDs
        const insertCourse = db.prepare(`INSERT INTO courses (course_name, course_code, faculty, created_at) VALUES (?, ?, ?, datetime('now'))`);
        const cs101 = insertCourse.run('Introduction to Programming', 'CS101', 'Engineering');
        const bm201 = insertCourse.run('Business Management', 'BM201', 'Business');
        const cs202 = insertCourse.run('Data Structures', 'CS202', 'Engineering');
        const bm301 = insertCourse.run('Marketing Principles', 'BM301', 'Business');

        const cs101Id = cs101.lastInsertRowid;
        const bm201Id = bm201.lastInsertRowid;
        const cs202Id = cs202.lastInsertRowid;
        const bm301Id = bm301.lastInsertRowid;

        // Insert sample classes
        const insertClass = db.prepare(`INSERT INTO classes (class_name, course_id, lecturer_id, venue, scheduled_time, created_at) VALUES (?, ?, ?, ?, ?, datetime('now'))`);
        insertClass.run('CS101-A', cs101Id, lecturer1Id, 'Room 101', '09:00:00');
        insertClass.run('CS101-B', cs101Id, lecturer1Id, 'Room 102', '14:00:00');
        insertClass.run('BM201-A', bm201Id, lecturer2Id, 'Room 201', '10:00:00');
        insertClass.run('CS202-A', cs202Id, lecturer1Id, 'Lab 1', '11:00:00');
        insertClass.run('BM301-A', bm301Id, lecturer2Id, 'Room 301', '13:00:00');

        // Get the inserted class IDs for reports
        const getClassId = db.prepare('SELECT id FROM classes WHERE class_name = ?');
        const class1Id = getClassId.get('CS101-A').id;
        const class2Id = getClassId.get('BM201-A').id;
        const class3Id = getClassId.get('CS202-A').id;
        const class4Id = getClassId.get('BM301-A').id;

        // Insert sample reports
        const insertReport = db.prepare(`INSERT INTO reports (class_id, week_of_reporting, date_of_lecture, topic_taught, learning_outcomes, lecturer_recommendations, actual_students_present, total_registered_students, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`);
        insertReport.run(class1Id, 1, '2023-09-01', 'Introduction to Programming', 'Students learned basic programming concepts', 'More practice exercises needed', 25, 30);
        insertReport.run(class1Id, 2, '2023-09-08', 'Variables and Data Types', 'Understanding of data types', 'Review session helpful', 28, 30);
        insertReport.run(class2Id, 1, '2023-09-02', 'Business Fundamentals', 'Basic business concepts covered', 'Group discussions effective', 20, 25);
        insertReport.run(class3Id, 1, '2023-09-03', 'Data Structures Basics', 'Arrays and linked lists introduced', 'Lab session was productive', 15, 20);
        insertReport.run(class4Id, 1, '2023-09-04', 'Marketing Strategies', 'Marketing mix discussed', 'Case studies engaging', 22, 25);

        console.log('Sample data inserted successfully!');

        console.log('Database initialization complete!');
    } catch (error) {
        console.error('Error initializing database:', error.message);
        process.exit(1);
    }
}

module.exports = initDatabase;
