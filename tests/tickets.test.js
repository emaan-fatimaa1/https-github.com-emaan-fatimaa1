const request = require('supertest');
const createApp = require('../backend');

let app;

const mockPool = {
    query: jest.fn()
};

beforeEach(() => {
    jest.clearAllMocks();
    app = createApp(mockPool);
});

describe('HelpDesk Ticket API Tests', () => {

    let ticketId = 1;

    // 1. CREATE TICKET
    test('Should create a new ticket', async () => {

        mockPool.query.mockResolvedValueOnce({ rows: [], rowCount: 1 });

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

        mockPool.query.mockResolvedValueOnce({
            rows: [{
                id: 1,
                title: 'Login Issue',
                description: 'Unable to login',
                priority: 'High',
                status: 'Open'
            }]
        });

        const response = await request(app)
            .get('/api/tickets');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);
        expect(response.body[0].title).toBe('Login Issue');
    });

    // 3. UPDATE TICKET
    test('Should update ticket status', async () => {

        mockPool.query.mockResolvedValueOnce({
            rows: [{ id: ticketId }],
            rowCount: 1
        });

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

        mockPool.query.mockResolvedValueOnce({
            rows: [{ id: ticketId }],
            rowCount: 1
        });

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