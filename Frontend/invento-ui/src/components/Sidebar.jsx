import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  FileText,
  Bell
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <NavLink to="/dashboard" className="side-link">
        <LayoutDashboard size={18} />
        Dashboard
      </NavLink>

      <NavLink to="/inventory" className="side-link">
        <Boxes size={18} />
        Inventory
      </NavLink>

      <NavLink to="/reports" className="side-link">
        <FileText size={18} />
        Reports
      </NavLink>

      <NavLink to="/alerts" className="side-link">
        <Bell size={18} />
        Alerts
      </NavLink>
    </div>
  );
}
