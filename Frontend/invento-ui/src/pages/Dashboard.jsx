import MainLayout from "../layouts/MainLayout";
import StockTrend from "../charts/StockTrend";
import CategoryChart from "../charts/CategoryChart";
import { useInventory } from "../context/InventoryContext";
import "../index.css";

export default function Dashboard() {

  const { totalItems, lowStock, expired, totalValue } = useInventory();
  const { items, loading } = useInventory();

  if (loading) return <p>Loading inventory...</p>;
  return (
    <MainLayout>
      <div className="page">

        <div className="grid-4">
          <div className="card">
            <p>Total Items</p>
            <h2>{totalItems}</h2>
          </div>

          <div className="card">
            <p>Low Stock</p>
            <h2>{lowStock}</h2>
          </div>

          <div className="card">
            <p>Expired</p>
            <h2>{expired}</h2>
          </div>

          <div className="card">
            <p>Total Value</p>
            <h2>₹{totalValue.toLocaleString()}</h2>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: "24px" }}>
          <StockTrend />
          <CategoryChart />
        </div>

      </div>
    </MainLayout>
  );
}
