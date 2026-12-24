const express = require('express');
const path = require('path');

function createApp(pool) {
    const app = express();

    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'public')));

    // HEALTH CHECK
    app.get('/health', async (req, res) => {
        try {
            await pool.query('SELECT 1');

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

    // CREATE TICKET
    app.post('/api/tickets', async (req, res) => {
        try {
            const { title, description, priority } = req.body;

            if (!title || !description || !priority) {
                return res.status(400).json({
                    message: 'Please provide all ticket details.'
                });
            }

            await pool.query(
                `INSERT INTO tickets (title, description, priority)
                 VALUES ($1, $2, $3)`,
                [title, description, priority]
            );

            res.status(201).json({
                message: 'Ticket created successfully!'
            });
        } catch (error) {
            console.error('Create ticket error:', error.message);
            res.status(500).json({
                message: 'Failed to create ticket.'
            });
        }
    });

    // GET ALL TICKETS
    app.get('/api/tickets', async (req, res) => {
        try {
            const result = await pool.query(
                'SELECT * FROM tickets ORDER BY created_at DESC'
            );

            res.json(result.rows);
        } catch (error) {
            console.error('Get tickets error:', error.message);
            res.status(500).json({
                message: 'Failed to fetch tickets.'
            });
        }
    });

    // UPDATE TICKET
    app.put('/api/tickets/:id', async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            const allowedStatuses = ['Open', 'In Progress', 'Resolved'];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    message: 'Invalid ticket status.'
                });
            }

            const result = await pool.query(
                'UPDATE tickets SET status = $1 WHERE id = $2 RETURNING id',
                [status, id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    message: 'Ticket not found.'
                });
            }

            res.json({
                message: 'Ticket status updated successfully!'
            });
        } catch (error) {
            console.error('Update ticket error:', error.message);
            res.status(500).json({
                message: 'Failed to update ticket.'
            });
        }
    });

    // DELETE TICKET
    app.delete('/api/tickets/:id', async (req, res) => {
        try {
            const { id } = req.params;

            const result = await pool.query(
                'DELETE FROM tickets WHERE id = $1 RETURNING id',
                [id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    message: 'Ticket not found.'
                });
            }

            res.json({
                message: 'Ticket deleted successfully!'
            });
        } catch (error) {
            console.error('Delete ticket error:', error.message);
            res.status(500).json({
                message: 'Failed to delete ticket.'
            });
        }
    });

    return app;
}

module.exports = createApp;