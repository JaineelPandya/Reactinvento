import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

// ✅ REGISTER REQUIRED COMPONENTS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function StockTrend() {
  const data = {
    labels: ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"],
    datasets: [
      {
        label: "Units",
        data: [0, 0, 0, 6500, 6200, 6200, 6200],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.3)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">Stock Trend (Last 7 Days)</h3>
      <Line data={data} />
    </div>
  );
}
