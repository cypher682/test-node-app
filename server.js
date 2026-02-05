const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 3000;

// Construct connection string from IDP variables or use provided URL
const dbConfig = {
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'testapp'
};

const hasDB = process.env.DB_TYPE !== 'none' && process.env.DB_HOST;

let pool;
if (hasDB) {
    pool = new Pool(dbConfig);
}

// Middleware
app.use(express.json());

// Routes
app.get('/', async (req, res) => {
    let dbStatus = 'disabled';
    let dbTime = null;

    if (pool) {
        try {
            const result = await pool.query('SELECT NOW() as current_time');
            dbStatus = 'connected';
            dbTime = result.rows[0].current_time;
        } catch (error) {
            dbStatus = 'error: ' + error.message;
        }
    }

    res.json({
        message: '🚀 IDP Test App Running!',
        status: 'healthy',
        database: dbStatus,
        timestamp: dbTime || new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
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
