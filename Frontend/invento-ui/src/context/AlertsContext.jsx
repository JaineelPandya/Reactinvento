import { createContext, useContext, useState } from "react";

const AlertsContext = createContext();

export function AlertsProvider({ children }) {
  const [alerts, setAlerts] = useState([
    { id: 1, type: "low", message: "Milk stock is low", read: false },
    { id: 2, type: "expired", message: "Item2 has expired", read: false },
    { id: 3, type: "low", message: "iPad stock is low", read: true },
  ]);

  const unreadCount = alerts.filter(a => !a.read).length;

  const markAsRead = (id) => {
    setAlerts(alerts.map(a =>
      a.id === id ? { ...a, read: true } : a
    ));
  };

  return (
    <AlertsContext.Provider value={{ alerts, unreadCount, markAsRead }}>
      {children}
    </AlertsContext.Provider>
  );
}

export function useAlerts() {
  return useContext(AlertsContext);
}
