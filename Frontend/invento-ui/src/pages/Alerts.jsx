import { useAlerts } from "../context/AlertsContext";
import "../styles/alerts.css";

export default function Alerts() {

  // 🔹 Get alerts data from context
  const { alerts, unreadCount, markAsRead } = useAlerts();

  return (
    <>
      <h1>Alerts</h1>

      <p className="mb-3">
        Unread Alerts: <strong>{unreadCount}</strong>
      </p>

      <div className="alerts-card">
        {alerts.length === 0 ? (
          <p>No alerts</p>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert-item ${alert.type} ${alert.read ? "read" : ""
                }`}
            >
              <span>{alert.message}</span>

              {!alert.read && (
                <button onClick={() => markAsRead(alert.id)}>
                  Mark as read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}
