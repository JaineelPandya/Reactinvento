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

export default function CategoryChart() {
  const { items } = useInventory();

  const categoryMap = {};

  items.forEach((item) => {
    categoryMap[item.category] =
      (categoryMap[item.category] || 0) + 1;
  });

  const data = {
    labels: Object.keys(categoryMap),
    datasets: [
      {
        data: Object.values(categoryMap),
        backgroundColor: ["#2563eb", "#16a34a", "#f59e0b"],
      },
    ],
  };

  return (
    <div className="card">
      <h3>Category Distribution</h3>
      <Doughnut data={data} />
    </div>
  );
}
