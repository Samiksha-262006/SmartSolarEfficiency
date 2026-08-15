import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { Activity, Download, Zap, Sun, BarChart2, PieChartIcon, TrendingUp, ArrowRight } from 'lucide-react';

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#0f172a',
        border: '1px solid #334155',
        borderRadius: '14px',
        padding: '12px 16px',
        fontSize: '11px',
        color: '#f8fafc',
        boxShadow: '0 20px 25px rgba(0,0,0,0.5)',
        minWidth: '160px'
      }}>
        <p style={{ color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>{label}</p>
        {payload.map((entry, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '3px' }}>
            <span style={{ color: entry.color }}>{entry.name}</span>
            <span style={{ fontWeight: 700, color: '#f1f5f9' }}>{entry.value}{entry.unit || ''}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CHART_CARD = {
  background: 'rgba(15, 23, 42, 0.9)',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: '24px',
  padding: '1.5rem',
  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
};

const CARD_TITLE = {
  fontSize: '0.85rem',
  fontWeight: 800,
  color: '#ffffff',
  marginBottom: '0.25rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const CARD_SUB = {
  fontSize: '0.68rem',
  color: '#64748b',
  marginBottom: '1rem',
};

export default function SolarChartsSection({ history = [], metrics = {}, singleGraph = false }) {
  const [timeframe, setTimeframe] = useState('15m');
  const [activeSeries, setActiveSeries] = useState({
    actual: true, expected: true, irradiance: true, pr: true
  });

  // Filtered history for main chart
  const chartData = (() => {
    if (!history || history.length === 0) return [];
    if (timeframe === '15m') return history.slice(-15);
    if (timeframe === '1h') return history.slice(-25);
    return history;
  })();

  // Bar chart - last 10 data points, voltage + current
  const barData = history.slice(-10).map(h => ({
    time: h.timestamp?.slice(-5) || '',
    voltage: h.panel_voltage || 0,
    current: h.panel_current || 0,
    power: h.actual_power_w || 0,
  }));

  // Pie chart - Energy distribution
  const pieData = [
    { name: 'Useful Output', value: Math.max(0, metrics.actual_power_w || 90), color: '#10b981' },
    { name: 'Soiling Loss', value: Math.max(0, (metrics.soiling_index_percent || 14) * 0.8), color: '#f59e0b' },
    { name: 'Thermal Loss', value: Math.max(0, (metrics.panel_temperature - 25) * 0.5 || 8), color: '#ef4444' },
    { name: 'Resistive Loss', value: 5, color: '#8b5cf6' },
  ];
  const totalPie = pieData.reduce((a, b) => a + b.value, 0);

  // System health radial data
  const healthData = [
    { name: 'Health Score', value: metrics.health_score || 88, fill: '#10b981', full: 100 },
    { name: 'PR Index', value: Math.min(100, metrics.performance_ratio_pr || 85), fill: '#f59e0b', full: 100 },
    { name: 'Irradiance %', value: Math.min(100, ((metrics.irradiance_wm2 || 770) / 1000) * 100), fill: '#38bdf8', full: 100 },
  ];

  // Temperature trend (use last 10 history points)
  const tempData = history.slice(-12).map(h => ({
    time: h.timestamp?.slice(-5) || '',
    temp: h.panel_temperature || 42,
    ambient: (h.panel_temperature || 42) - 15,
  }));

  // Export CSV
  const handleExportCSV = () => {
    if (!chartData || chartData.length === 0) return;
    const headers = ["Timestamp", "Actual Power (W)", "Expected Power (W)", "Irradiance (W/m2)", "PR (%)", "Voltage (V)", "Current (A)"];
    const rows = chartData.map(d => [
      d.timestamp, d.actual_power_w, d.expected_power_w,
      d.irradiance_wm2, d.performance_ratio_pr, d.panel_voltage, d.panel_current
    ]);
    const csv = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csv));
    link.setAttribute("download", `solar_telemetry_${Date.now()}.csv`);
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  const toggleSeries = (key) => setActiveSeries(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* ═══════════════════════════════════════════════════════════
          CHART 1: Dual-Axis Power Telemetry Line Chart (Main)
      ═══════════════════════════════════════════════════════════ */}
      <div style={CHART_CARD}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <div style={CARD_TITLE}>
              <span style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
                <Zap style={{ width: '16px', height: '16px', color: '#f59e0b' }} />
              </span>
              Real-Time Telemetry & Forecast Dual-Axis Stream
            </div>
            <p style={CARD_SUB}>Actual vs Expected Power (Left Axis) · Irradiance & PR% (Right Axis)</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', background: '#020617', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)', padding: '3px', gap: '2px' }}>
              {['15m', '1h', '6h', 'Realtime'].map(tf => (
                <button key={tf} onClick={() => setTimeframe(tf)} style={{
                  padding: '4px 12px', borderRadius: '9px', fontSize: '11px', fontWeight: 700, border: 'none', cursor: 'pointer',
                  background: timeframe === tf ? '#f59e0b' : 'transparent',
                  color: timeframe === tf ? '#020617' : '#64748b',
                  transition: 'all 0.2s',
                }}>{tf}</button>
              ))}
            </div>
            <button onClick={handleExportCSV} style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              background: 'rgba(30,41,59,0.8)', color: '#94a3b8',
              padding: '6px 12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.07)',
              fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit'
            }}>
              <Download style={{ width: '13px', height: '13px', color: '#f59e0b' }} />
              Export CSV
            </button>
            {singleGraph && (
              <Link to="/analytics" style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                background: '#f59e0b', color: '#0f172a',
                padding: '6px 12px', borderRadius: '10px', border: 'none',
                fontSize: '11px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'none'
              }}>
                View All Analytics
                <ArrowRight style={{ width: '13px', height: '13px' }} />
              </Link>
            )}
          </div>
        </div>

        {/* Series Toggles */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
          {[
            { key: 'actual', label: 'Actual Power (W)', color: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
            { key: 'expected', label: 'Expected Power (W)', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
            { key: 'irradiance', label: 'Irradiance (W/m²)', color: '#38bdf8', bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' },
            { key: 'pr', label: 'Performance Ratio (%)', color: '#c084fc', bg: 'rgba(192,132,252,0.1)', border: 'rgba(192,132,252,0.25)' },
          ].map(s => (
            <button key={s.key} onClick={() => toggleSeries(s.key)} style={{
              display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px',
              borderRadius: '8px', border: `1px solid ${activeSeries[s.key] ? s.border : 'rgba(255,255,255,0.06)'}`,
              background: activeSeries[s.key] ? s.bg : 'rgba(2,6,23,0.5)',
              color: activeSeries[s.key] ? s.color : '#475569',
              fontSize: '11px', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.color, opacity: activeSeries[s.key] ? 1 : 0.3 }} />
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ height: '340px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 40, left: 10, bottom: 10 }}>
              <defs>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expectedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="timestamp" stroke="#475569" fontSize={10} tickLine={false} dy={8} tick={{ fill: '#64748b' }} />
              <YAxis yAxisId="left" stroke="#475569" fontSize={10} tickLine={false} unit="W" domain={[0, 'dataMax + 150']} tick={{ fill: '#64748b' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#475569" fontSize={10} tickLine={false} domain={[0, 1100]} tick={{ fill: '#64748b' }} />
              <Tooltip content={<CustomTooltip />} />
              {activeSeries.actual && (
                <Area yAxisId="left" type="monotone" dataKey="actual_power_w" name="Actual Power" stroke="#10b981" strokeWidth={2.5} fill="url(#actualGrad)" dot={false} />
              )}
              {activeSeries.expected && (
                <Line yAxisId="left" type="monotone" dataKey="expected_power_w" name="Expected Power" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" dot={false} />
              )}
              {activeSeries.irradiance && (
                <Line yAxisId="right" type="monotone" dataKey="irradiance_wm2" name="Irradiance" stroke="#38bdf8" strokeWidth={1.5} dot={false} />
              )}
              {activeSeries.pr && (
                <Line yAxisId="right" type="monotone" dataKey="performance_ratio_pr" name="PR %" stroke="#c084fc" strokeWidth={1.5} dot={false} />
              )}
              <ReferenceLine yAxisId="left" y={metrics.expected_power_w || 900} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth={1} label={{ value: 'Target', fill: '#f59e0b', fontSize: 10 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {!singleGraph && (
        <>
          {/* ═══════════════════════════════════════════════════════════
              ROW 2: Bar Chart + Pie Chart side by side
          ═══════════════════════════════════════════════════════════ */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

        {/* CHART 2: Bar Chart - Voltage & Current per reading */}
        <div style={CHART_CARD}>
          <div style={CARD_TITLE}>
            <span style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
              <BarChart2 style={{ width: '16px', height: '16px', color: '#38bdf8' }} />
            </span>
            Voltage & Current Readings
          </div>
          <p style={CARD_SUB}>Last 10 telemetry samples — IoT sensor feed</p>
          <div style={{ height: '270px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }} barGap={4}>
                <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={9} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis stroke="#475569" fontSize={9} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey="voltage" name="Voltage (V)" fill="#38bdf8" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
                <Bar dataKey="current" name="Current (A)" fill="#10b981" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 3: Pie Chart - Energy Loss Distribution */}
        <div style={CHART_CARD}>
          <div style={CARD_TITLE}>
            <span style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
              <PieChartIcon style={{ width: '16px', height: '16px', color: '#f59e0b' }} />
            </span>
            Energy Distribution Analysis
          </div>
          <p style={CARD_SUB}>Useful output vs system losses breakdown</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', height: '270px' }}>
            <div style={{ flex: 1, height: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} fillOpacity={0.9} stroke={entry.color} strokeWidth={0.5} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${((v / totalPie) * 100).toFixed(1)}%`, '']} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '130px' }}>
              {pieData.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: item.color, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', lineHeight: 1.2 }}>{item.name}</p>
                    <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f1f5f9' }}>{((item.value / totalPie) * 100).toFixed(1)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          ROW 3: Radial Chart + Temperature Bar Chart
      ═══════════════════════════════════════════════════════════ */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '1.5rem' }}>

        {/* CHART 4: Radial Gauge - System Health Scores */}
        <div style={CHART_CARD}>
          <div style={CARD_TITLE}>
            <span style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
              <Activity style={{ width: '16px', height: '16px', color: '#10b981' }} />
            </span>
            System Performance Gauges
          </div>
          <p style={CARD_SUB}>Health · PR Index · Irradiance efficiency</p>
          <div style={{ height: '270px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="25%"
                outerRadius="85%"
                barSize={14}
                data={healthData}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar
                  minAngle={15}
                  background={{ fill: 'rgba(255,255,255,0.04)' }}
                  clockWise
                  dataKey="value"
                  cornerRadius={7}
                />
                <Tooltip
                  formatter={(v) => [`${v.toFixed(1)}%`]}
                  contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: '11px' }}
                />
                <Legend
                  iconSize={10}
                  wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                  formatter={(value) => {
                    const item = healthData.find(d => d.name === value);
                    return <span style={{ color: item?.fill }}>{value}: {item?.value?.toFixed(1)}%</span>;
                  }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 5: Area Chart - Power Output over Time */}
        <div style={CHART_CARD}>
          <div style={CARD_TITLE}>
            <span style={{ background: 'rgba(192,132,252,0.1)', border: '1px solid rgba(192,132,252,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
              <TrendingUp style={{ width: '16px', height: '16px', color: '#c084fc' }} />
            </span>
            Panel Temperature Trend
          </div>
          <p style={CARD_SUB}>Panel surface vs estimated ambient temperature (°C)</p>
          <div style={{ height: '270px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tempData} margin={{ top: 10, right: 20, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ambGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} unit="°C" tick={{ fill: '#64748b' }} domain={['dataMin - 3', 'dataMax + 3']} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Area type="monotone" dataKey="temp" name="Panel Temp °C" stroke="#ef4444" strokeWidth={2} fill="url(#tempGrad)" dot={false} />
                <Area type="monotone" dataKey="ambient" name="Ambient Temp °C" stroke="#38bdf8" strokeWidth={1.5} fill="url(#ambGrad)" dot={false} />
                <ReferenceLine y={45} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Thermal Limit', fill: '#f59e0b', fontSize: 9 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          CHART 6: Full-width Stacked Bar - Hourly Power Generation
      ═══════════════════════════════════════════════════════════ */}
      <div style={CHART_CARD}>
        <div style={CARD_TITLE}>
          <span style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '10px', padding: '4px', display: 'flex' }}>
            <Sun style={{ width: '16px', height: '16px', color: '#f59e0b' }} />
          </span>
          Actual vs Expected Power Output — Stacked Comparison
        </div>
        <p style={CARD_SUB}>Identifying performance gaps across the last 15 data intervals</p>
        <div style={{ height: '260px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData.map(d => ({
                time: d.timestamp?.slice(-5) || '',
                actual: d.actual_power_w || 0,
                gap: Math.max(0, (d.expected_power_w || 0) - (d.actual_power_w || 0)),
                pr: d.performance_ratio_pr || 0,
              }))}
              margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
              barSize={16}
            >
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} tick={{ fill: '#64748b' }} />
              <YAxis stroke="#475569" fontSize={10} tickLine={false} unit="W" tick={{ fill: '#64748b' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="actual" name="Actual Power (W)" stackId="a" fill="#10b981" fillOpacity={0.85} radius={[0, 0, 0, 0]} />
              <Bar dataKey="gap" name="Power Gap / Loss (W)" stackId="a" fill="#ef4444" fillOpacity={0.6} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
        </>
      )}

    </div>
  );
}
