import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useInventory } from "../context/InventoryContext";

// ✅ REGISTER REQUIRED PARTS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function StockTrend() {
  const { items } = useInventory();

  // 🔹 Fake timeline but real quantities
  const labels = items.map((item) => item.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Quantity",
        data: items.map((item) => item.qty),
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.2)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="card">
      <h3>Stock Trend</h3>
      <Line data={data} />
    </div>
  );
}