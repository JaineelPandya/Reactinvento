import { useState } from "react";
import "./ItemModal.css";

export default function EditItemModal({ item, onSave, onClose }) {
  // 🔹 Use empty state for adding items
  const initialState = item ? { ...item, quantity: item.quantity || item.qty, expiry_date: item.expiry_date || item.expiry } : {
    sku: "",
    name: "",
    category: "",
    quantity: 0,
    price: 0,
    status: "ok",
    expiry_date: ""
  };

  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{item ? "Edit Item" : "Add New Item"}</h2>

        {!item && (
          <div className="form-group">
            <label>SKU</label>
            <input name="sku" value={form.sku} onChange={handleChange} placeholder="Unique SKU" />
          </div>
        )}

        <div className="form-group">
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Item Name" />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input name="quantity" type="number" value={form.quantity} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input name="price" type="number" value={form.price} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input name="expiry_date" type="date" value={form.expiry_date} onChange={handleChange} />
        </div>

        {/* Status is auto-calculated by backend, but we keep it read-only or remove it for Add */}
        {item && (
          <div className="form-group">
            <label>Status (Auto-calculated)</label>
            <input disabled value={form.status || "Unknown"} />
          </div>
        )}

        <div className="modal-actions">
          <button className="save-btn" onClick={() => onSave(form)}>Save</button>
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
