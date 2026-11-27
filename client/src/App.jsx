
import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TicketList from "./components/TicketList";
import TicketForm from "./components/TicketForm";

const API_URL = "http://localhost:3000/api/tickets";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Navigate to application sections
  function handleNavigate(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Load tickets from the backend
  useEffect(() => {
    async function fetchTickets() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch tickets");
        }

        const data = await response.json();
        setTickets(data);

      } catch (error) {
        console.error("Error loading tickets:", error);
        alert("Could not load tickets from the server.");

      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);

  // Create a new ticket
  async function addTicket(newTicket) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTicket)
      });

      if (!response.ok) {
        throw new Error("Failed to create ticket");
      }

      const data = await response.json();

      setTickets((previousTickets) => [
        ...previousTickets,
        data.ticket
      ]);

      alert("Ticket created successfully!");

    } catch (error) {
      console.error("Error creating ticket:", error);
      alert("Could not create ticket.");
    }
  }

  // Update ticket status
  async function updateTicketStatus(ticketId, newStatus) {
    try {
      const response = await fetch(
        `${API_URL}/${ticketId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update ticket status");
      }

      const data = await response.json();

      setTickets((previousTickets) =>
        previousTickets.map((ticket) =>
          ticket.id === ticketId
            ? {
                ...ticket,
                status: data.ticket.status
              }
            : ticket
        )
      );

      console.log(data.message);

    } catch (error) {
      console.error("Error updating ticket:", error);
      alert("Could not update ticket status.");
    }
  }

  // Show loading message
  if (loading) {
    return <p>Loading tickets...</p>;
  }

  return (
    <div className="app">
      <Header />

      <div className="app-layout">

        <Sidebar onNavigate={handleNavigate} />

        <div className="main-content">

          <div id="dashboard">
            <Dashboard tickets={tickets} />
          </div>

          <div id="tickets">
            <TicketList
              tickets={tickets}
              onUpdateStatus={updateTicketStatus}
            />
          </div>

          <div id="new-ticket">
            <TicketForm onAddTicket={addTicket} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
