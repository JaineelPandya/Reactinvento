import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api"; // Ensure you rely on the configured axios setup
import { useAuth } from "./AuthContext";

const AlertsContext = createContext();

export function AlertsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [alerts, setAlerts] = useState([]);

  // Use useCallback because it's a dependency for useEffect
  const fetchAlerts = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      // Endpoint is /api/dashboard/alerts/ based on urls.py
      const response = await api.get("/dashboard/alerts/");
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      setAlerts(data);
    } catch (error) {
      console.error("Failed to fetch alerts", error);
      setAlerts([]); // Prevent crash on error
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAlerts();
      const interval = setInterval(fetchAlerts, 15000); // 15s polling
      return () => clearInterval(interval);
    } else {
      setAlerts([]);
    }
  }, [isAuthenticated, fetchAlerts]);

  const unreadCount = alerts.filter(a => !a.read).length;

  const markAsRead = async (id) => {
    // Optimistic UI update
    setAlerts(prev => prev.map(a =>
      a.id === id ? { ...a, read: true } : a
    ));
    try {
      await api.post(`/dashboard/alerts/${id}/read/`);
    } catch (e) {
      console.error("Failed to mark alert as read", e);
      // Revert if needed, but low priority
    }
  };

  return (
    <AlertsContext.Provider value={{ alerts, unreadCount, markAsRead, fetchAlerts }}>
      {children}
    </AlertsContext.Provider>
  );
}

export function useAlerts() {
  return useContext(AlertsContext);
}
