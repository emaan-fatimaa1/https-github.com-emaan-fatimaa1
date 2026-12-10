const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'helpdesk.db');

async function initializeDatabase(options = {}) {

    const SQL = await initSqlJs();

    let db;

    const inMemory = options.inMemory === true;

    if (inMemory) {

        db = new SQL.Database();

    } else if (fs.existsSync(dbPath)) {

        const fileBuffer = fs.readFileSync(dbPath);
        db = new SQL.Database(fileBuffer);

    } else {

        db = new SQL.Database();

    }

    db.run(`
        CREATE TABLE IF NOT EXISTS tickets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            priority TEXT NOT NULL,
            status TEXT DEFAULT 'Open',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    function saveDatabase() {

        if (inMemory) return;

        const data = db.export();
        fs.writeFileSync(dbPath, Buffer.from(data));

    }

    saveDatabase();

    return { db, saveDatabase };

}

module.exports = initializeDatabase;