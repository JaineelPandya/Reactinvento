import { useState } from "react";
import "../styles/inventory.css";
import { useInventory } from "../context/InventoryContext";
import { useAuth } from "../context/AuthContext";
import { useAlerts } from "../context/AlertsContext";
import EditItemModal from "../components/EditItemModal";

import { inventoryAPI } from "../services/api"; // Added import

export default function Inventory() {
  // 🔹 AUTH
  const { user } = useAuth();

  // 🔹 INVENTORY CONTEXT (MUST COME FIRST)
  const { items, updateItem, deleteItem, fetchInventory } = useInventory();
  const { fetchAlerts } = useAlerts();

  // 🔹 LOCAL UI STATE
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // 🔹 DERIVED DATA (AFTER items EXISTS)
  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "all" || (item.status || "").toLowerCase() === status)

  );

  return (
    <>
      <h1>Inventory</h1>

      <div className="inventory-card">
        {/* 🔹 SEARCH & FILTER */}
        <div className="flex-row">
          <input
            className="search"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="in stock">In Stock</option>
            <option value="low stock">Low Stock</option>
            <option value="expired">Expired</option>
          </select>

          {/* 🔹 ADD ITEM BUTTON */}
          {user?.role === "admin" && (
            <button
              className="add-btn"
              onClick={() => {
                setSelectedItem(null); // Ensure null for new item
                setIsEditOpen(true);
              }}
            >
              + Add Item
            </button>
          )}
        </div>

        {/* 🔹 INVENTORY TABLE */}
        <table className="inventory-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Status</th>
              <th>Expiry</th>
              {user?.role === "admin" && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  No items found
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.sku} className={item.status}>
                  <td>{item.sku}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price}</td>
                  <td>
                    <span
                      className={`badge ${(item.status || "").toLowerCase() === 'ok' ? 'ok' :
                        (item.status || "").toLowerCase() === 'low' ? 'low' :
                          (item.status || "").toLowerCase() === 'expired' ? 'expired' : 'neutral'
                        }`}
                    >
                      {(item.status || "").toLowerCase() === "ok"
                        ? "In Stock"
                        : (item.status || "").toLowerCase() === "low"
                          ? "Low Stock"
                          : (item.status || "").toLowerCase() === "expired"
                            ? "Expired"
                            : item.status || "Unknown"}
                    </span>
                  </td>
                  <td>{item.expiry_date}</td>

                  {user?.role === "admin" && (
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => {
                          setSelectedItem(item);
                          setIsEditOpen(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteItem(item.sku)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 EDIT MODAL (HANDLES BOTH ADD AND EDIT) */}
      {isEditOpen && (
        <EditItemModal
          item={selectedItem}
          onSave={async (formData) => {
            try {
              if (selectedItem) {
                // Edit existing
                await updateItem(formData);
              } else {
                // Create new
                await inventoryAPI.createItem(formData);
                await fetchInventory(); // Refresh list
                fetchAlerts(); // Refresh alerts explicitly
              }
              setIsEditOpen(false);
              setSelectedItem(null);
            } catch (err) {
              console.error("Save failed", err);
              // Extract error message from backend response
              const errorMsg = err.response?.data
                ? JSON.stringify(err.response.data)
                : "Failed to save item. Please check your inputs.";
              alert(errorMsg);
            }
          }}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedItem(null);
          }}
        />
      )}
    </>
  );
}
