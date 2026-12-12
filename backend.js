const express = require('express');
const path = require('path');

function createApp(database) {

    const app = express();

    const { db, saveDatabase } = database;

    // Middleware
    app.use(express.json());

    // Frontend
    app.use(express.static(path.join(__dirname, 'public')));
    // HEALTH CHECK API
app.get('/health', (req, res) => {

    try {
        db.exec('SELECT 1');

        res.status(200).json({
            status: 'OK',
            message: 'HelpDesk is healthy',
            database: 'Connected'
        });

    } catch (error) {
        res.status(503).json({
            status: 'ERROR',
            message: 'HelpDesk is unhealthy',
            database: 'Unavailable'
        });
    }

});

    // 1. CREATE TICKET API
    app.post('/api/tickets', (req, res) => {

        const { title, description, priority } = req.body;

        if (!title || !description || !priority) {
            return res.status(400).json({
                message: 'Please provide all ticket details.'
            });
        }

        db.run(
            `INSERT INTO tickets (title, description, priority)
             VALUES (?, ?, ?)`,
            [title, description, priority]
        );

        saveDatabase();

        res.status(201).json({
            message: 'Ticket created successfully!'
        });

    });

    // 2. GET ALL TICKETS API
    app.get('/api/tickets', (req, res) => {

        const result = db.exec('SELECT * FROM tickets');

        const tickets = result.length > 0
            ? result[0].values.map(row => ({
                id: row[0],
                title: row[1],
                description: row[2],
                priority: row[3],
                status: row[4],
                created_at: row[5]
            }))
            : [];

        res.json(tickets);

    });

    // 3. UPDATE TICKET API
    app.put('/api/tickets/:id', (req, res) => {

        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['Open', 'In Progress', 'Resolved'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid ticket status.'
            });
        }

        const result = db.exec(
            'SELECT id FROM tickets WHERE id = ?',
            [Number(id)]
        );

        if (result.length === 0 || result[0].values.length === 0) {
            return res.status(404).json({
                message: 'Ticket not found.'
            });
        }

        db.run(
            'UPDATE tickets SET status = ? WHERE id = ?',
            [status, Number(id)]
        );

        saveDatabase();

        res.json({
            message: 'Ticket status updated successfully!'
        });

    });

    // 4. DELETE TICKET API
    app.delete('/api/tickets/:id', (req, res) => {

        const { id } = req.params;

        const result = db.exec(
            'SELECT id FROM tickets WHERE id = ?',
            [Number(id)]
        );

        if (result.length === 0 || result[0].values.length === 0) {
            return res.status(404).json({
                message: 'Ticket not found.'
            });
        }

        db.run(
            'DELETE FROM tickets WHERE id = ?',
            [Number(id)]
        );

        saveDatabase();

        res.json({
            message: 'Ticket deleted successfully!'
        });

    });

    return app;
}

module.exports = createApp;