
import { useState } from "react";

function TicketList({ tickets, onUpdateStatus }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      ticket.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" ||
      ticket.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <section className="ticket-list">
      <h2>Recent Tickets</h2>

      <div className="ticket-filters">
        <input
          type="text"
          placeholder="Search tickets..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Hardware">Hardware</option>
          <option value="Software">Software</option>
          <option value="Network">Network</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {filteredTickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        filteredTickets.map((ticket) => (
          <div className="ticket" key={ticket.id}>
            <h3>
              #{String(ticket.id).padStart(3, "0")} - {ticket.title}
            </h3>

            <p>Category: {ticket.category}</p>
            <p>Description: {ticket.description}</p>
            <p>Requester: {ticket.requester}</p>
            <p>Status:{" "}
                <span className={`status-badge ${ticket.status.toLowerCase().replace(" ", "-")}`}>
                  {ticket.status}
                </span>
            </p>

            <label>Update Status:</label>

            <select
              value={ticket.status}
              onChange={(e) =>
                onUpdateStatus(ticket.id, e.target.value)
              }
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        ))
      )}
    </section>
  );
}

export default TicketList;
