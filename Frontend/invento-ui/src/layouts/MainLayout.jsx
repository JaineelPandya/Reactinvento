import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#0f172a",
          color: "#fff",
          flexShrink: 0,
        }}
      >
        <Sidebar />
      </aside>

      {/* Page Content */}
      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        <div style={{ padding: "24px", flex: 1 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}