import { useState, useEffect } from "react";
import StockTrend from "../charts/StockTrend";
import CategoryChart from "../charts/CategoryChart";
import { useInventory } from "../context/InventoryContext"; // Keep existing imports
import { useAlerts } from "../context/AlertsContext"; // Import useAlerts
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { dashboardAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth(); // Keep auth
  // We largely ignore inventory context stats now as we fetch fresh stats from dashboard API
  // but we can keep using them if we want live client-side stats.
  // HOWEVER, for charts we MUST use server stats.

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { alerts } = useAlerts();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await dashboardAPI.getStats();
        setStats(response.data);
      } catch (err) {
        console.error("Dashboard stats fetch failed", err);
        setError("Failed to load dashboard statistics");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 20, color: "red" }}>
        <h3>Error loading dashboard</h3>
        {/* Retry button? */}
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="grid-4">
        <div className="card">
          <p>Total Items</p>
          <h2>{stats?.total_items || 0}</h2>
        </div>

        <div className="card">
          <p>Low Stock</p>
          <h2>{stats?.low_stock_items || 0}</h2>
        </div>

        <div className="card">
          <p>Expired</p>
          <h2>{stats?.expired_items || 0}</h2>
        </div>

        <div className="card">
          <p>Total Value</p>
          <h2>₹{(stats?.total_stock_value || 0).toLocaleString()}</h2>
        </div>
      </div>

      <div className="grid-2 mt-4">
        {/* Pass backend stats to charts */}
        <StockTrend data={stats?.stock_trend || []} />
        <CategoryChart data={stats?.category_distribution || []} />
      </div>

      <div className="mt-4 card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Recent Alerts</h3>
          <button
            onClick={() => navigate('/alerts')}
            style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer' }}
          >
            View All
          </button>
        </div>

        {alerts.length === 0 ? (
          <p>No active alerts</p>
        ) : (
          <div className="alerts-list">
            {alerts.slice(0, 3).map(alert => (
              <div key={alert.id} className={`alert-item ${alert.type} ${alert.read ? 'read' : ''}`} style={{ marginBottom: '8px', padding: '8px', borderRadius: '4px', border: '1px solid #eee' }}>
                <span>{alert.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
