import { createContext, useContext, useEffect, useState } from "react";
import { inventoryAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [items, setItems] = useState([]); // ✅ always array
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInventory = async () => {
    if (!isAuthenticated) return;

    try {
      setLoading(true);
      setError(null);

      const response = await inventoryAPI.getInventory();

      // ✅ FIX: handle paginated + non-paginated responses
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setItems(data);
    } catch (err) {
      console.error("Inventory fetch failed:", err);
      setError("Failed to load inventory");
      setItems([]); // ✅ prevent crashes
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchInventory();
    } else {
      setItems([]);
    }
  }, [isAuthenticated]);

  // ✅ SAFE derived values
  const totalItems = items.length;
  const lowStock = items.filter((i) => (i.status || "").toLowerCase() === "low" || (i.status || "").toLowerCase() === "low stock").length;
  const expired = items.filter((i) => (i.status || "").toLowerCase() === "expired").length;
  const totalValue = items.reduce(
    (sum, item) => sum + (parseFloat(item.quantity || item.qty) || 0) * (parseFloat(item.price) || 0),
    0
  );

  const updateItem = async (updatedItem) => {
    try {
      // Optimistic update
      setItems((prev) =>
        prev.map((item) => (item.id === updatedItem.id || item.sku === updatedItem.sku ? updatedItem : item))
      );
      // Wait for API (assuming SKU is the ID or there's an ID field)
      const id = updatedItem.id || updatedItem.sku;
      await inventoryAPI.updateItem(id, updatedItem);
    } catch (err) {
      console.error("Failed to update item", err);
      // Revert on failure (reload inventory)
      fetchInventory();
    }
  };

  const deleteItem = async (id) => {
    try {
      // Optimistic delete
      setItems((prev) => prev.filter((item) => item.id !== id && item.sku !== id));
      await inventoryAPI.deleteItem(id);
    } catch (err) {
      console.error("Failed to delete item", err);
      fetchInventory();
    }
  };

  return (
    <InventoryContext.Provider
      value={{
        items,
        loading,
        error,
        fetchInventory,
        updateItem,
        deleteItem,
        totalItems,
        lowStock,
        expired,
        totalValue,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within InventoryProvider");
  }
  return context;
}