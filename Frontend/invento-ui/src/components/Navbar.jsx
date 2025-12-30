import { Bell } from "lucide-react";
import { useAlerts } from "../context/AlertsContext";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { unreadCount } = useAlerts();
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <h3>Invento</h3>

      <div className="nav-right">
        <div className="bell-wrapper">
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="alert-badge">{unreadCount}</span>
          )}
        </div>

        <span>
          {user?.name} ({user?.role})
        </span>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
