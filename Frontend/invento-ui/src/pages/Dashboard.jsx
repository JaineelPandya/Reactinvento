import MainLayout from "../layouts/MainLayout";
import StockTrend from "../charts/StockTrend";
import CategoryChart from "../charts/CategoryChart";
import "../index.css";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="page">
        <div className="grid-4">
          <div className="card"><p>Total Items</p><h2>10</h2></div>
          <div className="card"><p>Low Stock</p><h2>0</h2></div>
          <div className="card"><p>Expired</p><h2>0</h2></div>
          <div className="card"><p>Total Value</p><h2>₹0</h2></div>
        </div>

        <div className="grid-2" style={{ marginTop: "24px" }}>
          <StockTrend />
          <CategoryChart />
        </div>
      </div>
    </MainLayout>
  );
}
