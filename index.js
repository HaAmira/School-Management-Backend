const express = require('express');
const cors = require('cors');
require('dotenv').config();

console.log(process.env.DB_PASSWORD);
const { initializeDB } = require('./config/db');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Initialize Database connection and create tables if not exists
// In a real production scenario, you'd likely use migrations instead.
initializeDB();

// Routes
app.use('/', schoolRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ message: 'School Management API is running' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
