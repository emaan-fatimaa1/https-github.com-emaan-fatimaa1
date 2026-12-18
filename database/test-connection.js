require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

async function testConnection() {
    try {
        const result = await pool.query(
            'SELECT NOW(), current_database()'
        );

        console.log('Supabase PostgreSQL Connected!');
        console.log('Database:', result.rows[0].current_database);
        console.log('Time:', result.rows[0].now);
    } catch (error) {
        console.error('Connection failed:', error.message);
    } finally {
        await pool.end();
    }
}

testConnection();