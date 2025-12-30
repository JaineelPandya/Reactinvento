import { useState } from "react";
import "./ItemModal.css";

export default function EditItemModal({ item, onSave, onClose }) {
  const [form, setForm] = useState({ ...item });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Edit Item</h2>

        <input name="name" value={form.name} onChange={handleChange} />
        <input name="qty" value={form.qty} onChange={handleChange} />
        <input name="price" value={form.price} onChange={handleChange} />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="ok">In Stock</option>
          <option value="low">Low Stock</option>
          <option value="expired">Expired</option>
        </select>

        <div className="modal-actions">
          <button onClick={() => onSave(form)}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
