const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 3000;

// Database connection (will be provided by IDP via DATABASE_URL)
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/testdb'
});

// Middleware
app.use(express.json());

// Routes
app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW() as current_time');
        res.json({
            message: '🚀 IDP Test App Running!',
            status: 'healthy',
            database: 'connected',
            timestamp: result.rows[0].current_time,
            environment: process.env.NODE_ENV || 'development'
        });
    } catch (error) {
        res.status(500).json({
            message: '❌ Database connection failed',
            error: error.message
        });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/info', (req, res) => {
    res.json({
        app: 'test-node-app',
        version: '1.0.0',
        node_version: process.version,
        uptime: process.uptime()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🗄️  Database: ${process.env.DATABASE_URL ? 'configured' : 'using default'}`);
});
