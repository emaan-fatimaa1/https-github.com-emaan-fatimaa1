const request = require('supertest');
const initializeDatabase = require('../database/db');
const createApp = require('../backend');

let app;
let db;

beforeAll(async () => {
    const database = await initializeDatabase({ inMemory: true });

    db = database.db;
    app = createApp(database);
});

afterAll(() => {
    db.close();
});

describe('HelpDesk Ticket API Tests', () => {

    let ticketId;

    // 1. CREATE TICKET
    test('Should create a new ticket', async () => {

        const response = await request(app)
            .post('/api/tickets')
            .send({
                title: 'Login Issue',
                description: 'Unable to login',
                priority: 'High'
            });

        expect(response.status).toBe(201);
        expect(response.body.message).toBe('Ticket created successfully!');

    });

    // 2. GET ALL TICKETS
    test('Should retrieve all tickets', async () => {

        const response = await request(app)
            .get('/api/tickets');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);

        ticketId = response.body[0].id;

        expect(response.body[0].title).toBe('Login Issue');

    });

    // 3. UPDATE TICKET
    test('Should update ticket status', async () => {

        const response = await request(app)
            .put(`/api/tickets/${ticketId}`)
            .send({
                status: 'Resolved'
            });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Ticket status updated successfully!');

    });

    // 4. DELETE TICKET
    test('Should delete a ticket', async () => {

        const response = await request(app)
            .delete(`/api/tickets/${ticketId}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Ticket deleted successfully!');

    });

    // 5. INVALID TICKET DATA
    test('Should reject ticket with missing details', async () => {

        const response = await request(app)
            .post('/api/tickets')
            .send({
                title: 'Test Ticket'
            });

        expect(response.status).toBe(400);

    });

});