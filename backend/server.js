
// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Database Configuration
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'CampusSheba'
};

// Home Route
app.get('/', (req, res) => {
    res.send('CampusSheba Backend is running!');
});

// Database Connection Test
app.get('/api/db-test', async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);

        const [rows] = await connection.query(
            'SELECT DATABASE() AS database_name'
        );

        await connection.end();

        res.json({
            message: 'Database connected successfully!',
            database: rows[0].database_name
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: 'Database connection failed.'
        });
    }
});

// Student Registration API
app.post('/api/register', async (req, res) => {
    let connection;

    try {
        // Receive registration data
        const { fullName, email, password } = req.body;

        // Check required fields
        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required.'
            });
        }

        // Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters.'
            });
        }

        // Hash password before saving
        const passwordHash = await bcrypt.hash(password, 10);

        // Connect to MySQL
        connection = await mysql.createConnection(dbConfig);

        // Insert student information
        await connection.execute(
            `INSERT INTO users (full_name, email, password_hash, role)
             VALUES (?, ?, ?, ?)`,
            [fullName.trim(), email.trim().toLowerCase(), passwordHash, 'student']
        );

        // Send success response
        res.status(201).json({
            message: 'Registration successful!'
        });

    } catch (error) {
        console.error(error.message);

        // Handle duplicate email
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'This email is already registered.'
            });
        }

        res.status(500).json({
            message: 'Registration failed. Please try again.'
        });

    } finally {
        // Close database connection
        if (connection) {
            await connection.end();
        }
    }
});


// Student Login API
app.post('/api/login', async (req, res) => {
    let connection;

    try {
        // Receive login information
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required.'
            });
        }

        // Connect to MySQL
        connection = await mysql.createConnection(dbConfig);

        // Find user by email
        const [users] = await connection.execute(
            'SELECT user_id, full_name, email, password_hash, role FROM users WHERE email = ?',
            [email.trim().toLowerCase()]
        );

        // Check whether user exists
        if (users.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const user = users[0];

        // Compare entered password with stored password hash
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        // Send successful login response
        res.json({
            message: 'Login successful!',
            user: {
                userId: user.user_id,
                fullName: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: 'Login failed. Please try again.'
        });

    } finally {
        // Close database connection
        if (connection) {
            await connection.end();
        }
    }
});


// Complaint Submission API
app.post('/api/complaints', async (req, res) => {
    let connection;

    try {
        // Receive complaint information
        const { email, category, title, location, description } = req.body;

        // Check required fields
        if (!email || !category || !title || !location || !description) {
            return res.status(400).json({
                message: 'Please fill in all complaint fields.'
            });
        }

        if (title.trim().length > 150) {
            return res.status(400).json({
                message: 'Complaint title must be within 150 characters.'
            });
        }

        // Connect to database
        connection = await mysql.createConnection(dbConfig);

        // Find the registered user
        const [users] = await connection.execute(
            'SELECT user_id FROM users WHERE email = ?',
            [email.trim().toLowerCase()]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: 'No registered account found with this email.'
            });
        }

        // Combine category, location and description
        const fullDescription =
            `Category: ${category}\nLocation: ${location}\nDetails: ${description}`;

        // Save complaint in database
        await connection.execute(
            `INSERT INTO complaints (user_id, title, description)
             VALUES (?, ?, ?)`,
            [users[0].user_id, title.trim(), fullDescription]
        );

        res.status(201).json({
            message: 'Complaint submitted successfully!'
        });

    } catch (error) {
        console.error('Complaint API error:', error.message);

        res.status(500).json({
            message: 'Unable to submit complaint.'
        });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
});


// Service Request API
app.post('/api/service-requests', async (req, res) => {
    let connection;

    try {
        // Receive service request information
        const { email, serviceType, title, location, description } = req.body;

        // Check required fields
        if (!email || !serviceType || !title || !location || !description) {
            return res.status(400).json({
                message: 'Please fill in all service request fields.'
            });
        }

        if (serviceType.trim().length > 150) {
            return res.status(400).json({
                message: 'Service name must be within 150 characters.'
            });
        }

        // Connect to database
        connection = await mysql.createConnection(dbConfig);

        // Find the registered user
        const [users] = await connection.execute(
            'SELECT user_id FROM users WHERE email = ?',
            [email.trim().toLowerCase()]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: 'No registered account found with this email.'
            });
        }

        // Combine title, location and description
        const fullDescription =
            `Request Title: ${title}\nLocation: ${location}\nDetails: ${description}`;

        // Save service request in database
        await connection.execute(
            `INSERT INTO service_requests (user_id, service_name, description)
             VALUES (?, ?, ?)`,
            [users[0].user_id, serviceType.trim(), fullDescription]
        );

        res.status(201).json({
            message: 'Service request submitted successfully!'
        });

    } catch (error) {
        console.error('Service Request API error:', error.message);

        res.status(500).json({
            message: 'Unable to submit service request.'
        });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
});



// Start Backend Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`CampusSheba server running on port ${PORT}`);
});
