
function Dashboard({ tickets }) {

  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <main className="dashboard">
      <h2>Dashboard</h2>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Tickets</h3>
          <p>{totalTickets}</p>
        </div>

        <div className="card">
          <h3>Open</h3>
          <p>{openTickets}</p>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <p>{inProgressTickets}</p>
        </div>

        <div className="card">
          <h3>Resolved</h3>
          <p>{resolvedTickets}</p>
        </div>

      </div>

      <div className="card support-contact-card">
        <h3>IT Support Contact</h3>
        <p>Need technical assistance? Contact our IT support team.</p>

        <p>020 0000 0000</p>

        <a href="tel:020 0000 0000" className="support-phone-link">
          Call IT Support
        </a>
      </div>

    </main>
  );
}

export default Dashboard;
