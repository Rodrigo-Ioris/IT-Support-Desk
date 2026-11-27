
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
    </aside>
  );
}

export default Sidebar;
