const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/database');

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

const PORT = process.env.PORT || 5000;

// Test database connection
async function testDatabaseConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('Database connected successfully!');
        connection.release();
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
}

app.listen(PORT, async () => {
    console.log(`LUCT Reporting System Server running on port ${PORT}`);
    await testDatabaseConnection();
});
