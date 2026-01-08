import { NavLink } from "react-router-dom";
import "../pages/dashboard.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="https://i.pravatar.cc/40" />
        <div>
          <strong>Grey Crusher</strong>
        </div>
      </div>

      <input className="search" placeholder="Search..." />

      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
          Dashboard
        </NavLink>
        <NavLink to="/sites">Sites</NavLink>
        <NavLink to="/crushers">Crushers</NavLink>
        <NavLink to="/diesel-log">Diesel Log</NavLink>
        <NavLink to="/material-types">Material Types</NavLink>
        <NavLink to="/rmc-plants">RMC Plants</NavLink>
        <NavLink to="/bitumin-plants">Bitumin Plants</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>

      <div className="user">
        <img src="https://i.pravatar.cc/50?img=12" />
        <div>
          <strong>John Doe</strong>
          <small>john.doe@gmail.com</small>
          <button className="logout">Logout</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
