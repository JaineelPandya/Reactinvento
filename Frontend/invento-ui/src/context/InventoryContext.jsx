import { createContext, useContext, useEffect, useState } from "react";
import { fetchInventory } from "../services/api";

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  // 🔹 INVENTORY DATA FROM BACKEND
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH INVENTORY ON APP LOAD
  useEffect(() => {
    fetchInventory()
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Inventory fetch failed:", err);
        setLoading(false);
      });
  }, []);

  // 🔹 UPDATE ITEM (FRONTEND FOR NOW)
  const updateItem = (updatedItem) => {
    setItems((prev) =>
      prev.map((item) =>
        item.sku === updatedItem.sku ? updatedItem : item
      )
    );
  };

  // 🔹 DELETE ITEM (FRONTEND FOR NOW)
  const deleteItem = (sku) => {
    setItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  // 🔹 DASHBOARD STATS (DERIVED)
  const totalItems = items.length;
  const lowStock = items.filter((i) => i.status === "low").length;
  const expired = items.filter((i) => i.status === "expired").length;
  const totalValue = items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  return (
    <InventoryContext.Provider
      value={{
        items,
        setItems,
        updateItem,
        deleteItem,
        totalItems,
        lowStock,
        expired,
        totalValue,
        loading,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

// 🔹 CUSTOM HOOK
export function useInventory() {
  return useContext(InventoryContext);
}
