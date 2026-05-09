const mysql = require('mysql2/promise');
// require('dotenv').config();

// Create a connection pool instead of a single connection
// This helps manage multiple concurrent requests efficiently
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'school_db',
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Function to initialize the database and create the table if it doesn't exist
const initializeDB = async () => {
    try {
        // First, check if database exists, if not, wait for the user to create it or create it if we have privileges.
        // We will assume the user has created the database `school_db`.
        // Let's create the schools table.
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS schools (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                address VARCHAR(255) NOT NULL,
                latitude FLOAT NOT NULL,
                longitude FLOAT NOT NULL
            )
        `;
        await pool.query(createTableQuery);
        console.log("Database table 'schools' ensured to exist.");
    } catch (error) {
        console.error("Error initializing database:", error.message);
    }
};

module.exports = { pool, initializeDB };
