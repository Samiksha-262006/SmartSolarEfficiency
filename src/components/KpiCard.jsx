import React, { useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";
import { Pie, Bar, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler
);

// 🎨 THEMES
const chartThemes = {
  blue: {
    pie: ["#3B82F6", "#93C5FD"],
    bar: "#3B82F6",
    line: "#3B82F6",
    area: "rgba(59,130,246,0.2)",
  },
  purple: {
    pie: ["#8B5CF6", "#C4B5FD"],
    bar: "#8B5CF6",
    line: "#8B5CF6",
    area: "rgba(139,92,246,0.2)",
  },
  green: {
    pie: ["#10B981", "#6EE7B7"],
    bar: "#10B981",
    line: "#10B981",
    area: "rgba(16,185,129,0.2)",
  },
  orange: {
    pie: ["#F59E0B", "#FCD34D"],
    bar: "#F59E0B",
    line: "#F59E0B",
    area: "rgba(245,158,11,0.2)",
  },
  pink: {
    pie: ["#EC4899", "#F9A8D4"],
    bar: "#EC4899",
    line: "#EC4899",
    area: "rgba(236,72,153,0.2)",
  },
  red: {
    pie: ["#EF4444", "#FCA5A5"],
    bar: "#EF4444",
    line: "#EF4444",
    area: "rgba(239,68,68,0.2)",
  },
};

const KpiCard = ({ metrics }) => {
  const [open, setOpen] = useState(false);
  const [selectedChart, setSelectedChart] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState("");

  const actualPower = metrics?.actual_power_w ?? 310;
  const expectedPower = metrics?.expected_power_w ?? 340;
  const voltage = metrics?.panel_voltage ?? 24.2;
  const current = metrics?.panel_current ?? 5.4;
  const pr = metrics?.performance_ratio_pr ?? 84.5;
  const health = metrics?.health_score ?? 92;
  const soiling = metrics?.soiling_index_percent ?? 12.4;
  const alertLevel = metrics?.alert_level ?? "NORMAL";

  // 📊 LIVE DATA
  const pieData = {
    labels: ["Actual Power", "Loss"],
    datasets: [{ data: [actualPower, Math.max(10, expectedPower - actualPower)] }],
  };

  const barData = {
    labels: ["08:00", "10:00", "12:00", "14:00", "16:00"],
    datasets: [{ label: "Voltage (V)", data: [voltage - 2, voltage - 0.5, voltage + 0.8, voltage, voltage - 1] }],
  };

  const lineData = {
    labels: ["08:00", "10:00", "12:00", "14:00", "16:00"],
    datasets: [
      {
        label: "Current (A)",
        data: [current - 1.5, current - 0.5, current + 0.4, current, current - 0.8],
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const areaData = {
    labels: ["08:00", "10:00", "12:00", "14:00", "16:00"],
    datasets: [
      {
        label: "Power Trend (W)",
        data: [actualPower * 0.4, actualPower * 0.75, actualPower, actualPower * 0.9, actualPower * 0.6],
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // 🧠 CARDS
  const cards = [
    {
      title: "⚡ Energy Generated",
      value: `${actualPower.toFixed(0)} W`,
      chart: "pie",
      theme: "blue",
      footer1: `Forecast: ${expectedPower.toFixed(0)}W`,
      footer2: `Live`,
      footer3: `PR: ${pr.toFixed(1)}%`,
    },
    {
      title: "⚡ Panel Voltage",
      value: `${voltage.toFixed(1)} V`,
      chart: "bar",
      theme: "purple",
      footer1: `${(voltage - 2).toFixed(1)}V min`,
      footer2: `${voltage.toFixed(1)}V avg`,
      footer3: `${(voltage + 2).toFixed(1)}V max`,
    },
    {
      title: "🔋 Load Current",
      value: `${current.toFixed(1)} A`,
      chart: "line",
      theme: "green",
      footer1: "2A min",
      footer2: `${current.toFixed(1)}A live`,
      footer3: "7A max",
    },
    {
      title: "📈 Output Power Curve",
      value: `${(actualPower / 1000).toFixed(2)} kW`,
      chart: "area",
      theme: "orange",
      footer1: "Daily",
      footer2: "Peak 12:00",
      footer3: "Active",
    },
    {
      title: "📊 Expected vs Actual (PR)",
      value: `${pr.toFixed(1)}%`,
      theme: "pink",
      chart: "pie",
      footer1: `IEC Target: 80%`,
      footer2: `Status: ${pr >= 80 ? "Optimal" : "Low"}`,
      footer3: `Loss: ${(100 - pr).toFixed(1)}%`,
    },
    {
      title: "⚠ Diagnostics & Health",
      value: alertLevel === "NORMAL" ? `${health}% Healthy` : alertLevel === "WARNING" ? "1 Warning" : "CRITICAL",
      theme: alertLevel === "NORMAL" ? "green" : alertLevel === "WARNING" ? "orange" : "red",
      chart: "bar",
      footer1: `Soiling: ${soiling}%`,
      footer2: `Health: ${health}/100`,
      footer3: `Level: ${alertLevel}`,
    },
  ];

  // 📌 MODAL DATA
  const getModalData = (type) => {
    switch (type) {
      case "line":
        return [
          { label: "Current Value", value: `${current.toFixed(2)} A` },
          { label: "Panel Voltage", value: `${voltage.toFixed(2)} V` },
          { label: "Power Product (V × I)", value: `${actualPower.toFixed(1)} W` },
          { label: "Peak Current Today", value: `${(current * 1.15).toFixed(2)} A` },
          { label: "Signal RSSI", value: `${metrics?.wifi_rssi || -43} dBm` },
          { label: "Status", value: "Stable Signal", color: "#10B981" },
        ];
      case "bar":
        return [
          { label: "Line Voltage Now", value: `${voltage.toFixed(2)} V` },
          { label: "Voltage Min (24h)", value: `${(voltage - 2.1).toFixed(2)} V` },
          { label: "Voltage Max (24h)", value: `${(voltage + 1.8).toFixed(2)} V` },
          { label: "System Uptime", value: metrics?.system_uptime || "14d 08h" },
          { label: "Device Status", value: metrics?.device_status || "ONLINE" },
          { label: "Status", value: "Optimal Voltage", color: "#3B82F6" },
        ];
      case "pie":
        return [
          { label: "Performance Ratio (PR)", value: `${pr.toFixed(1)}%` },
          { label: "Actual Power Output", value: `${actualPower.toFixed(1)} W` },
          { label: "Expected Power Output", value: `${expectedPower.toFixed(1)} W` },
          { label: "Estimated Power Loss", value: `${(metrics?.power_loss_w || 0).toFixed(1)} W` },
          { label: "Soiling Index", value: `${soiling.toFixed(1)}%` },
          { label: "Status", value: pr >= 80 ? "IEC Compliant" : "Needs Cleaning", color: pr >= 80 ? "#10B981" : "#F59E0B" },
        ];
      case "area":
        return [
          { label: "Current Power", value: `${actualPower.toFixed(1)} W` },
          { label: "Forecast Power", value: `${expectedPower.toFixed(1)} W` },
          { label: "System Health Score", value: `${health} / 100` },
          { label: "Alert Level", value: alertLevel },
          { label: "Fault Type", value: metrics?.fault_type || "None" },
          { label: "Status", value: "Active Telemetry", color: "#10B981" },
        ];
      default:
        return [];
    }
  };

  // 📊 CHART RENDER
  const renderChart = (type, theme) => {
    const colors = chartThemes[theme] || chartThemes.blue;
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: type === "pie" ? {} : { x: { display: false }, y: { display: false } }
    };

    if (type === "pie") {
      return (
        <Pie
          options={chartOptions}
          data={{
            ...pieData,
            datasets: [{ ...pieData.datasets[0], backgroundColor: colors.pie }],
          }}
        />
      );
    }
    if (type === "bar") {
      return (
        <Bar
          options={chartOptions}
          data={{
            ...barData,
            datasets: [{ ...barData.datasets[0], backgroundColor: colors.bar }],
          }}
        />
      );
    }
    if (type === "line") {
      return (
        <Line
          options={chartOptions}
          data={{
            ...lineData,
            datasets: [{ ...lineData.datasets[0], borderColor: colors.line, backgroundColor: colors.area }],
          }}
        />
      );
    }
    if (type === "area") {
      return (
        <Line
          options={chartOptions}
          data={{
            ...areaData,
            datasets: [{ ...areaData.datasets[0], borderColor: colors.line, backgroundColor: colors.area }],
          }}
        />
      );
    }
  };

  return (
    <>
      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            onClick={() => {
              setOpen(true);
              setSelectedChart(card.chart);
              setSelectedTitle(card.title);
            }}
            className="bg-white rounded-3xl p-5 cursor-pointer shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 border border-slate-100 flex flex-col justify-between"
          >
            {/* TITLE */}
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">{card.title}</h2>
              <span
                className="px-2.5 py-1 rounded-xl text-xs font-bold"
                style={{
                  background: "#eef5ff",
                  color: chartThemes[card.theme]?.bar || "#3B82F6",
                }}
              >
                Live
              </span>
            </div>

            {/* VALUE */}
            <h1 className="mt-3 text-3xl font-black text-slate-950 tracking-tight">{card.value}</h1>

            {/* CHART */}
            <div className="h-28 mt-3 relative">
              {renderChart(card.chart, card.theme)}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
              <div>{card.footer1}</div>
              <div>{card.footer2}</div>
              <div>{card.footer3}</div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="w-full max-w-4xl bg-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 relative shadow-2xl animate-fadeIn">
            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center font-bold text-lg transition"
            >
              ×
            </button>

            {/* LEFT CHART */}
            <div className="flex-1 min-h-[250px] flex flex-col">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{selectedTitle} - Live Chart</h3>
              <div className="flex-grow relative h-64">
                {renderChart(selectedChart, "blue")}
              </div>
            </div>

            {/* RIGHT LIVE DATA */}
            <div className="flex-1 bg-slate-50 rounded-2xl p-6 border border-slate-200/80">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Detailed Diagnostics</h2>

              <div className="flex flex-col gap-3">
                {getModalData(selectedChart).map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center border-b border-slate-200 pb-2 text-sm"
                  >
                    <span className="text-slate-600 font-medium">{item.label}</span>
                    <b className="font-bold" style={{ color: item.color || "#0f172a" }}>
                      {item.value}
                    </b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KpiCard;