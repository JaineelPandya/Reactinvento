import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { InventoryProvider } from "./context/InventoryContext";
import { AlertsProvider } from "./context/AlertsContext";
import ErrorBoundary from "./components/ErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ErrorBoundary>
      <AuthProvider>
        <InventoryProvider>
          <AlertsProvider>
            <App />
          </AlertsProvider>
        </InventoryProvider>
      </AuthProvider>
    </ErrorBoundary>
  </BrowserRouter>
);
