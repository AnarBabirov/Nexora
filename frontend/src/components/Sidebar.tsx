import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import {
  Layers,
  LayoutDashboard,
  ListTodo,
  FolderKanban,
  Bell,
  Settings,
  ChevronsUpDown,
  LogOut
} from "lucide-react";

export const Sidebar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login")

  }
  return (
    <aside className="sidebar">
      <Link to="/app" className="sidebar-logo">
        <Layers size={24} />
        <h1>Nexora</h1>
      </Link>

      <NavLink
        to="/app/workspaces"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        <ChevronsUpDown size={20} />
        Workspace Selector
      </NavLink>

      <nav className="sidebar-nav">
        <NavLink
          to="/app"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/app/tasks"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <ListTodo size={20} />
          My Tasks
        </NavLink>

        <NavLink
          to="/app/projects"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <FolderKanban size={20} />
          Projects
        </NavLink>

        <NavLink
          to="/app/notifications"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <Bell size={20} />
          Notifications
        </NavLink>
      </nav>

      <NavLink
        to="/app/settings"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        <Settings size={20} />
        Settings
      </NavLink>


      {user && (
        <div className="sidebar-profile">
          <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-info">
            <p>{user.name}</p>
            <span>{user.email}</span>
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={19} />
          </button>
        </div>
      )}
    </aside>
  );
};
