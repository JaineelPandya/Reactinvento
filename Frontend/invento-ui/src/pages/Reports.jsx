import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useInventory } from "../context/InventoryContext";
import * as XLSX from "xlsx";
import "../styles/reports.css";

export default function Reports() {
  const { items, totalItems, totalValue, lowStock, expired } = useInventory();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // 🔹 CSV DOWNLOAD
  const downloadCSV = () => {
    const headers = [
      "SKU",
      "Name",
      "Category",
      "Quantity",
      "Price",
      "Status",
      "Expiry",
    ];

    const rows = items.map(item =>
      [
        item.sku,
        item.name,
        item.category,
        item.qty,
        item.price,
        item.status,
        item.expiry,
      ].join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "inventory_report.csv";
    a.click();
  };

  // 🔹 EXCEL DOWNLOAD
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(items);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");

    XLSX.writeFile(workbook, "inventory_report.xlsx");
  };

  return (
    <MainLayout>
      <h1>Reports</h1>

      {/* 🔹 DATE FILTER UI */}
      <div className="report-filter">
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      </div>

      {/* 🔹 ACTION BUTTONS */}
      <div className="report-actions">
        <button onClick={downloadCSV}>Download CSV</button>
        <button onClick={downloadExcel}>Download Excel</button>
      </div>

      {/* 🔹 SUMMARY CARDS */}
      <div className="grid-4">
        <div className="card">
          <p>Total Items</p>
          <h2>{totalItems}</h2>
        </div>
        <div className="card">
          <p>Total Value</p>
          <h2>₹{totalValue.toLocaleString()}</h2>
        </div>
        <div className="card">
          <p>Low Stock</p>
          <h2>{lowStock}</h2>
        </div>
        <div className="card">
          <p>Expired</p>
          <h2>{expired}</h2>
        </div>
      </div>
    </MainLayout>
  );
}
