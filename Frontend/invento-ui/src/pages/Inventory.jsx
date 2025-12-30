import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import "../styles/inventory.css";
import { useInventory } from "../context/InventoryContext";
import { useAuth } from "../context/AuthContext";
import EditItemModal from "../components/EditItemModal";

export default function Inventory() {
  // 🔹 AUTH
  const { user } = useAuth();

  // 🔹 INVENTORY CONTEXT (MUST COME FIRST)
  const { items, updateItem, deleteItem } = useInventory();

  // 🔹 LOCAL UI STATE
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  
  // 🔹 DERIVED DATA (AFTER items EXISTS)
  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "all" || item.status === status)
  
  );

  return (
    <MainLayout>
      <h1>Inventory</h1>

      <div className="inventory-card">
        {/* 🔹 SEARCH & FILTER */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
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
            <option value="ok">In Stock</option>
            <option value="low">Low Stock</option>
            <option value="expired">Expired</option>
          </select>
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
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No items found
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.sku} className={item.status}>
                  <td>{item.sku}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.price}</td>
                  <td>
                    <span className={`badge ${item.status}`}>
                      {item.status === "ok"
                        ? "In Stock"
                        : item.status === "low"
                        ? "Low Stock"
                        : "Expired"}
                    </span>
                  </td>
                  <td>{item.expiry}</td>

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

      {/* 🔹 EDIT MODAL */}
      {isEditOpen && selectedItem && (
        <EditItemModal
          item={selectedItem}
          onSave={(updatedItem) => {
            updateItem(updatedItem);
            setIsEditOpen(false);
            setSelectedItem(null);
          }}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedItem(null);
          }}
        />
      )}
    </MainLayout>
  );
}
