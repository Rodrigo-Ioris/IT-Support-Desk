
import express from "express";
import cors from "cors";
import fs from "node:fs";

const server = express();
const PORT = 3000;

// Middleware
server.use(cors());
server.use(express.json());

// JSON file location
const DATA_FILE = new URL("./tickets.json", import.meta.url);

// Read tickets from JSON
function getTickets() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// Save tickets to JSON
function saveTickets(tickets) {
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify(tickets, null, 2)
  );
}

// GET all tickets
server.get("/api/tickets", (request, response) => {
  const tickets = getTickets();
  response.json(tickets);
});

// CREATE new ticket
server.post("/api/tickets", (request, response) => {
  const tickets = getTickets();

  const newTicket = {
    ...request.body,
    id: tickets.length > 0
      ? Math.max(...tickets.map(ticket => ticket.id)) + 1
      : 1,
    status: "Open"
  };

  tickets.push(newTicket);
  saveTickets(tickets);

  response.status(201).json({
    message: "Ticket created successfully",
    ticket: newTicket
  });
});

// UPDATE ticket status
server.put("/api/tickets/:id/status", (request, response) => {
  const tickets = getTickets();

  const id = Number(request.params.id);
  const { status } = request.body;

  const validStatuses = ["Open", "In Progress", "Resolved"];

  if (!validStatuses.includes(status)) {
    return response.status(400).json({
      message: "Invalid ticket status"
    });
  }

  const ticket = tickets.find(item => item.id === id);

  if (!ticket) {
    return response.status(404).json({
      message: "Ticket not found"
    });
  }

  ticket.status = status;

  saveTickets(tickets);

  response.json({
    message: "Ticket status updated successfully",
    ticket
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
