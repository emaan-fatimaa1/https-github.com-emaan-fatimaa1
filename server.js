const pool = require('./database/pool');
const createApp = require('./backend');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Verify PostgreSQL connection
        await pool.query('SELECT 1');

        console.log('Supabase PostgreSQL Connected!');

        const app = createApp(pool);

        app.listen(PORT, () => {
            console.log(`HelpDesk server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer();