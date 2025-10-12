-- Drop existing tables if they exist
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS ratings;
DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS program_leader_assignments;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS timetable;

-- USERS TABLE (Students, Lecturers, PRLs, PLs)
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('student', 'lecturer', 'prl', 'pl')),
    faculty TEXT,
    created_at TEXT
);

-- COURSES TABLE
CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_name TEXT NOT NULL,
    course_code TEXT NOT NULL UNIQUE,
    faculty TEXT,
    created_at TEXT
);

-- CLASSES TABLE
CREATE TABLE classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_name TEXT NOT NULL,
    course_id INTEGER NOT NULL,
    lecturer_id INTEGER NOT NULL,
    venue TEXT,
    scheduled_time TEXT,
    day_of_week TEXT, -- Added for display
    semester TEXT, -- Added for display
    created_at TEXT,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- NEW: TIMETABLE TABLE (to link multiple classes by time/day)
CREATE TABLE timetable (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    day_of_week TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    venue TEXT,
    created_at TEXT,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- REPORTS TABLE
CREATE TABLE reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    week_of_reporting INTEGER NOT NULL,
    date_of_lecture TEXT NOT NULL,
    topic_taught TEXT,
    learning_outcomes TEXT,
    lecturer_recommendations TEXT,
    actual_students_present INTEGER,
    total_registered_students INTEGER,
    created_at TEXT,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- RATINGS TABLE
CREATE TABLE ratings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    class_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comments TEXT,
    created_at TEXT,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- FEEDBACK TABLE
CREATE TABLE feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    report_id INTEGER NOT NULL,
    prl_id INTEGER NOT NULL,
    feedback_text TEXT,
    created_at TEXT,
    FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE,
    FOREIGN KEY (prl_id) REFERENCES users(id) ON DELETE CASCADE
);

-- PROGRAM LEADER ASSIGNMENTS TABLE
CREATE TABLE program_leader_assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pl_id INTEGER NOT NULL,
    lecturer_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    created_at TEXT,
    FOREIGN KEY (pl_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- SAMPLE DATA (for testing display)
INSERT INTO users (email, password, full_name, role, faculty, created_at)
VALUES 
('lecturer1@luct.ac.ls', 'pass123', 'Mr. Mokoena', 'lecturer', 'IT', datetime('now')),
('student1@luct.ac.ls', 'pass123', 'Keneuoe Tshabalala', 'student', 'IT', datetime('now'));

INSERT INTO courses (course_name, course_code, faculty, created_at)
VALUES 
('Web Design', 'WD101', 'IT', datetime('now')),
('Database Systems', 'DB102', 'IT', datetime('now'));

INSERT INTO classes (class_name, course_id, lecturer_id, venue, scheduled_time, day_of_week, semester, created_at)
VALUES
('Web Design 1A', 1, 1, 'Lab 3', '09:00 - 10:30', 'Monday', 'Semester 1', datetime('now')),
('Database Systems 2B', 2, 1, 'Room B', '11:00 - 12:30', 'Tuesday', 'Semester 1', datetime('now'));

INSERT INTO timetable (class_id, day_of_week, start_time, end_time, venue, created_at)
VALUES
(1, 'Monday', '09:00', '10:30', 'Lab 3', datetime('now')),
(2, 'Tuesday', '11:00', '12:30', 'Room B', datetime('now'));
