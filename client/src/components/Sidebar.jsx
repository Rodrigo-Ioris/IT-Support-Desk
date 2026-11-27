
function Sidebar({ onNavigate }) {
  return (
    <aside className="sidebar">
      <h2>Menu</h2>

      <nav>
        <ul>
          <li>
            <button onClick={() => onNavigate("dashboard")}>
              Dashboard
            </button>
          </li>

          <li>
            <button onClick={() => onNavigate("tickets")}>
              All Tickets
            </button>
          </li>

          <li>
            <button onClick={() => onNavigate("new-ticket")}>
              New Ticket
            </button>
          </li>
        </ul>
      </nav>

      <div className="sidebar-contact">
        <h3>IT Support</h3>
        <p>020 0000 0000</p>

        <a href="tel:020 0000 0000">
          Call Support
        </a>
      </div>

    </aside>
  );
}

export default Sidebar;
