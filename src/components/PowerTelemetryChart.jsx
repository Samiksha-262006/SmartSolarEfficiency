import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { Activity, Download, Maximize2, Zap, Sun, BarChart2 } from 'lucide-react';

export default function PowerTelemetryChart({ history = [] }) {
  const [timeframe, setTimeframe] = useState('15m');
  const [activeSeries, setActiveSeries] = useState({
    actual: true,
    expected: true,
    irradiance: true,
    pr: true
  });

  // Filter history based on selected timeframe view
  const getFilteredData = () => {
    if (!history || history.length === 0) return [];
    if (timeframe === '15m') return history.slice(-15);
    if (timeframe === '1h') return history.slice(-25);
    return history;
  };

  const chartData = getFilteredData();

  // Export Telemetry to CSV
  const handleExportCSV = () => {
    if (!chartData || chartData.length === 0) return;
    const headers = ["Timestamp", "Actual Power (W)", "Expected Power (W)", "Irradiance (W/m2)", "Performance Ratio (%)", "Panel Voltage (V)", "Panel Current (A)"];
    const rows = chartData.map(d => [
      d.timestamp,
      d.actual_power_w,
      d.expected_power_w,
      d.irradiance_wm2,
      d.performance_ratio_pr,
      d.panel_voltage,
      d.panel_current
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `solar_telemetry_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSeries = (key) => {
    setActiveSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col h-full">
      
      {/* Chart Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Zap className="w-5 h-5 stroke-[2.5]" />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">Real-Time Telemetry & Forecast Dual-Axis Stream</h2>
          </div>
          <p className="text-slate-400 text-xs mt-1">
            Comparing Actual vs Model Expected Power (Left Axis) with Solar Irradiance & PR % (Right Axis)
          </p>
        </div>

        {/* Timeframe & Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Timeframe Switcher */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            {['15m', '1h', '6h', 'Realtime'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 rounded-lg transition ${
                  timeframe === tf 
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-700 transition"
            title="Download CSV dataset"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Series Toggles */}
      <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-semibold px-2">
        <button
          onClick={() => toggleSeries('actual')}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border transition ${
            activeSeries.actual ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span>Actual Power (W)</span>
        </button>

        <button
          onClick={() => toggleSeries('expected')}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border transition ${
            activeSeries.expected ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span>Expected Power (W)</span>
        </button>

        <button
          onClick={() => toggleSeries('irradiance')}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border transition ${
            activeSeries.irradiance ? 'bg-sky-500/10 border-sky-500/30 text-sky-400' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
          <span>Irradiance (W/m²)</span>
        </button>

        <button
          onClick={() => toggleSeries('pr')}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border transition ${
            activeSeries.pr ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400"></span>
          <span>Performance Ratio (%)</span>
        </button>
      </div>

      {/* Main Recharts Dual-Y Axis Chart */}
      <div className="w-full pt-2 h-[380px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
            <defs>
              <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="expectedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            
            <XAxis 
              dataKey="timestamp" 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false}
              dy={8}
            />

            {/* Left Y-Axis: Power (W) */}
            <YAxis 
              yAxisId="left" 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false} 
              unit=" W"
              domain={[0, 'dataMax + 200']}
            />

            {/* Right Y-Axis: Irradiance (W/m2) & PR (%) */}
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false} 
              unit=" units"
              domain={[0, 1100]}
            />

            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                borderColor: '#334155', 
                borderRadius: '16px', 
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)',
                color: '#f8fafc',
                fontSize: '12px',
                padding: '12px'
              }}
              formatter={(value, name) => {
                if (name === "actual_power_w") return [`${value} W`, "Actual Power"];
                if (name === "expected_power_w") return [`${value} W`, "Expected Power"];
                if (name === "irradiance_wm2") return [`${value} W/m²`, "Irradiance"];
                if (name === "performance_ratio_pr") return [`${value}%`, "Performance Ratio"];
                return [value, name];
              }}
            />

            {/* Area: Actual Power */}
            {activeSeries.actual && (
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="actual_power_w"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#actualGradient)"
                isAnimationActive={true}
              />
            )}

            {/* Line: Expected Power */}
            {activeSeries.expected && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="expected_power_w"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
                isAnimationActive={true}
              />
            )}

            {/* Line: Irradiance */}
            {activeSeries.irradiance && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="irradiance_wm2"
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
              />
            )}

            {/* Line: PR % */}
            {activeSeries.pr && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="performance_ratio_pr"
                stroke="#c084fc"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
              />
            )}

          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
