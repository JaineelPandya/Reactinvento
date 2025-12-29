import { Bell, LogOut } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-title">Invento</div>

      <div className="navbar-right">
        <Bell size={18} />
        <div className="navbar-user">Jai</div>
        <button className="logout-btn">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
