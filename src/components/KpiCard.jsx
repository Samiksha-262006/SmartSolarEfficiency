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

const KpiCard = () => {
  const [open, setOpen] = useState(false);
  const [selectedChart, setSelectedChart] = useState(null);

  // 📊 DATA
  const pieData = {
    labels: ["Generated", "Loss"],
    datasets: [{ data: [83, 17] }],
  };

  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [{ label: "Voltage", data: [22, 24, 23, 25, 21] }],
  };

  const lineData = {
    labels: ["1PM", "2PM", "3PM", "4PM", "5PM"],
    datasets: [
      {
        label: "Current",
        data: [2, 4, 3, 5, 4],
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const areaData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Energy Trend",
        data: [120, 150, 180, 170, 210],
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // 🧠 CARDS
  const cards = [
    {
      title: "⚡ Energy Generated",
      value: "18.4 kWh",
      chart: "pie",
      theme: "blue",
      footer1: "0.005",
      footer2: "18.4",
      footer3: "122",
    },
    {
      title: "⚡ Voltage",
      value: "24.5 V",
      chart: "bar",
      theme: "purple",
      footer1: "22V",
      footer2: "24V",
      footer3: "26V",
    },
    {
      title: "🔋 Current",
      value: "5.2 A",
      chart: "line",
      theme: "green",
      footer1: "2A",
      footer2: "5A",
      footer3: "7A",
    },
    {
      title: "📈 Average Output",
      value: "21 kWh",
      chart: "area",
      theme: "orange",
      footer1: "Daily",
      footer2: "Weekly",
      footer3: "Monthly",
    },
    {
      title: "📊 Expected vs Actual",
      value: "83%",
      theme: "pink",
      chart: "pie",
      footer1: "Expected",
      footer2: "Actual",
      footer3: "Loss",
    },
    {
      title: "⚠ Issues Detected",
      value: "3 Issues",
      theme: "red",
      chart: "bar",
      footer1: "Dust",
      footer2: "Heating",
      footer3: "Voltage",
    },
  ];

  // 📌 MODAL DATA
  const getModalData = (type) => {
    switch (type) {
      case "line":
        return [
          { label: "Current Value", value: "5.2 A" },
          { label: "Per Second", value: "0.02 A" },
          { label: "Per Minute", value: "1.2 A" },
          { label: "Per Hour", value: "72 A" },
          { label: "Last Week", value: "410 A" },
          { label: "Status", value: "Stable", color: "#10B981" },
        ];

      case "bar":
        return [
          { label: "Voltage Now", value: "24.5 V" },
          { label: "Per Second", value: "0.01 V" },
          { label: "Per Minute", value: "0.6 V" },
          { label: "Per Hour", value: "36 V" },
          { label: "Last Week", value: "210 V" },
          { label: "Status", value: "Optimal", color: "#3B82F6" },
        ];

      case "pie":
        return [
          { label: "Efficiency", value: "83%" },
          { label: "Generated Today", value: "18.4 kWh" },
          { label: "Loss", value: "17%" },
          { label: "Weekly Avg", value: "122 kWh" },
          { label: "Peak Output", value: "2.1 kW" },
          { label: "Status", value: "Good", color: "#F59E0B" },
        ];

      case "area":
        return [
          { label: "Current Output", value: "21 kWh" },
          { label: "Per Day", value: "21 kWh" },
          { label: "Per Week", value: "145 kWh" },
          { label: "Per Month", value: "620 kWh" },
          { label: "Growth", value: "+12%" },
          { label: "Status", value: "Increasing", color: "#10B981" },
        ];

      default:
        return [];
    }
  };

  // 📊 CHART RENDER
  const renderChart = (type, theme) => {
    const colors = chartThemes[theme];

    if (type === "pie") {
      return (
        <Pie
          data={{
            ...pieData,
            datasets: [
              {
                ...pieData.datasets[0],
                backgroundColor: colors.pie,
              },
            ],
          }}
        />
      );
    }

    if (type === "bar") {
      return (
        <Bar
          data={{
            ...barData,
            datasets: [
              {
                ...barData.datasets[0],
                backgroundColor: colors.bar,
              },
            ],
          }}
        />
      );
    }

    if (type === "line") {
      return (
        <Line
          data={{
            ...lineData,
            datasets: [
              {
                ...lineData.datasets[0],
                borderColor: colors.line,
                backgroundColor: colors.area,
              },
            ],
          }}
        />
      );
    }

    if (type === "area") {
      return (
        <Line
          data={{
            ...areaData,
            datasets: [
              {
                ...areaData.datasets[0],
                borderColor: colors.line,
                backgroundColor: colors.area,
              },
            ],
          }}
        />
      );
    }
  };

  return (
    <>
      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "29px",
        }}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            onClick={() => {
              setOpen(true);
              setSelectedChart(card.chart);
            }}
            style={{
              background: "white",
              borderRadius: "25px",
              padding: "12px",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            }}
          >
            {/* TITLE */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#0f172a",
                }}
              >
                {card.title}
              </h2>

              <span
                style={{
                  background: "#eef5ff",
                  color: chartThemes[card.theme].bar,
                  padding: "5px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              >
                Live
              </span>
            </div>

            {/* VALUE */}
            <h1
              style={{
                marginTop: "15px",
                fontSize: "26px",
                fontWeight: "700",
                color: "#0b1b33",
              }}
            >
              {card.value}
            </h1>

            {/* CHART */}
            <div style={{ height: "120px", marginTop: "15px" }}>
              {renderChart(card.chart, card.theme)}
            </div>

            {/* FOOTER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "12px",
                borderTop: "1px solid #eee",
                paddingTop: "10px",
                fontSize: "12px",
              }}
            >
              <div>{card.footer1}</div>
              <div>{card.footer2}</div>
              <div>{card.footer3}</div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "80%",
              background: "white",
              borderRadius: "25px",
              padding: "30px",
              display: "flex",
              gap: "30px",
              position: "relative",
            }}
          >
            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            {/* LEFT CHART */}
            <div style={{ flex: 1, height: "320px" }}>
              {renderChart(selectedChart, "blue")}
            </div>

            {/* RIGHT LIVE DATA */}
            <div
              style={{
                flex: 1,
                background: "#f8fbff",
                borderRadius: "20px",
                padding: "25px",
              }}
            >
              <h2
                style={{
                  fontSize: "22px",
                  marginBottom: "15px",
                  color: "#0f172a",
                }}
              >
                Live Data
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {getModalData(selectedChart).map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #e5e7eb",
                      paddingBottom: "6px",
                    }}
                  >
                    <span>{item.label}</span>
                    <b style={{ color: item.color || "#0f172a" }}>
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