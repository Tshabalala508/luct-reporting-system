const express = require('express');
const cors = require('cors');
require('dotenv').config();
const nodemailer = require('nodemailer');
const db = require('./config/database');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const courseRoutes = require('./routes/courses');
const classRoutes = require('./routes/classes');
const ratingRoutes = require('./routes/ratings');
const feedbackRoutes = require('./routes/feedback');
const userRoutes = require('./routes/users');

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/users', userRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'LUCT Reporting System API is running!' });
});

const PORT = process.env.PORT || 5000; // Updated port

// Test database connection
function testDatabaseConnection() {
    try {
        db.prepare('SELECT 1').get();
        console.log('Database connected successfully!');
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
}

// Initialize database if needed
const initDb = require('./scripts/initDatabase');
initDb();

app.listen(PORT, () => {
    console.log(`LUCT Reporting System Server running on port ${PORT}`);
    testDatabaseConnection();
});
