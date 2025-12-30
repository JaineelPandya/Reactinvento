import "./ItemModal.css";

export default function ItemModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Item Details</h2>

        <p><strong>SKU:</strong> {item.sku}</p>
        <p><strong>Name:</strong> {item.name}</p>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Quantity:</strong> {item.qty}</p>
        <p><strong>Price:</strong> ₹{item.price}</p>
        <p><strong>Status:</strong> {item.status}</p>
        <p><strong>Expiry:</strong> {item.expiry}</p>

        <div className="modal-actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
