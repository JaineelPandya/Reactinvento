import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler // Import Filler for area chart effect
} from "chart.js";
import { Line } from "react-chartjs-2";

// ✅ REGISTER REQUIRED PARTS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function StockTrend({ data = [] }) {
  // data is array of { day: 'Mon', total_quantity: 50, ... }

  const labels = data.map((d) => d.day);
  const quantities = data.map((d) => d.total_quantity);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Total Stock Quantity",
        data: quantities,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.2)",
        tension: 0.4,
        fill: true
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <div className="card">
      <h3>Stock Trend (Last 7 Days)</h3>
      <Line data={chartData} options={options} />
    </div>
  );
}