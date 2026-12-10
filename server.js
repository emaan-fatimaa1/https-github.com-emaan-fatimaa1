const initializeDatabase = require('./database/db');
const createApp = require('./backend');

const PORT = 3000;

async function startServer() {

    const database = await initializeDatabase();

    const app = createApp(database);

    app.listen(PORT, () => {
        console.log(`HelpDesk server running on port ${PORT}`);
    });

}

startServer().catch(error => {
    console.error('Server startup failed:', error);
});
