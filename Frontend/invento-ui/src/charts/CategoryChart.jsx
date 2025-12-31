import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useInventory } from "../context/InventoryContext";

// ✅ REGISTER
ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryChart({ data = [] }) {
  // data is array of { category_name: 'Food', count: 5 }

  const labels = data.map(d => d.category_name);
  const counts = data.map(d => d.count);

  const chartData = {
    labels,
    datasets: [
      {
        data: counts,
        backgroundColor: ["#2563eb", "#16a34a", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"],
      },
    ],
  };

  return (
    <div className="card">
      <h3>Category Distribution</h3>
      <div style={{ maxHeight: '300px', display: 'flex', justifyContent: 'center' }}>
        <Doughnut data={chartData} />
      </div>
    </div>
  );
}
