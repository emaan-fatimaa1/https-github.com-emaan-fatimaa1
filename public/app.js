const ticketForm = document.getElementById('ticketForm');
const ticketsTable = document.getElementById('ticketsTable');

// GET API - Load tickets and update dashboard
async function loadTickets() {

    try {

        const response = await fetch('/api/tickets');

        if (!response.ok) {
            throw new Error('Failed to fetch tickets');
        }

        const tickets = await response.json();

        // Calculate Ticket Statistics
        const total = tickets.length;

        const open = tickets.filter(ticket => ticket.status === 'Open').length;

        const inProgress = tickets.filter(ticket => ticket.status === 'In Progress').length;

        const resolved = tickets.filter(ticket => ticket.status === 'Resolved').length;


        // Update Statistics Numbers
        document.getElementById('totalTickets').textContent = total;

        document.getElementById('openTickets').textContent = open;

        document.getElementById('progressTickets').textContent = inProgress;

        document.getElementById('resolvedTickets').textContent = resolved;


        // Update Progress Bars Dynamically
        const progressData = [
            ['.blue-fill', total],
            ['.orange-fill', open],
            ['.purple-fill', inProgress],
            ['.green-fill', resolved]
        ];

        const maxTickets = 7;

        progressData.forEach(([selector, count]) => {

            const percentage = Math.min((count / maxTickets) * 100, 100);

            document.querySelector(selector).style.width = `${percentage}%`;

        });


        // Display Tickets
        ticketsTable.innerHTML = '';

        if (tickets.length === 0) {

            ticketsTable.innerHTML = `
                <tr>
                    <td colspan="5">No tickets found.</td>
                </tr>
            `;

            return;
        }

        tickets.forEach(ticket => {

            const row = document.createElement('tr');

            row.innerHTML = `
                <td>#HD-${ticket.id}</td>

                <td>
                    <strong></strong>
                    <small>${ticket.created_at}</small>
                </td>

                <td>
                    <span class="priority ${ticket.priority.toLowerCase()}">
                        ${ticket.priority}
                    </span>
                </td>

                <td>
                    <select class="status-dropdown" data-id="${ticket.id}">
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </td>

                <td>
                    <button class="delete-btn" data-id="${ticket.id}">
                        Delete
                    </button>
                </td>
            `;

            row.querySelector('strong').textContent = ticket.title;

            row.querySelector('select').value = ticket.status;

            ticketsTable.appendChild(row);

        });

    } catch (error) {

        console.error('Error loading tickets:', error);

    }

}


// PUT API - Update Ticket Status
ticketsTable.addEventListener('change', async (event) => {

    if (!event.target.classList.contains('status-dropdown')) {
        return;
    }

    const ticketId = event.target.dataset.id;
    const newStatus = event.target.value;

    try {

        const response = await fetch(`/api/tickets/${ticketId}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                status: newStatus
            })

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        await loadTickets();

    } catch (error) {

        console.error('Unable to update ticket status:', error);

    }

});


// DELETE API - Delete Ticket
ticketsTable.addEventListener('click', async (event) => {

    if (!event.target.classList.contains('delete-btn')) {
        return;
    }

    const ticketId = event.target.dataset.id;

    const confirmDelete = confirm(
        'Are you sure you want to delete this ticket?'
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/api/tickets/${ticketId}`, {

            method: 'DELETE'

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        await loadTickets();

    } catch (error) {

        console.error('Unable to delete ticket:', error);

    }

});


// POST API - Create New Ticket
ticketForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const ticketData = {

        title: document.getElementById('title').value,

        description: document.getElementById('description').value,

        priority: document.getElementById('priority').value

    };

    try {

        const response = await fetch('/api/tickets', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(ticketData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        ticketForm.reset();

        await loadTickets();

    } catch (error) {

        console.error('Error creating ticket:', error);

    }

});


// Load Data When Dashboard Opens
loadTickets();
