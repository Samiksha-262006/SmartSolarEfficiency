import React from 'react';
import { Activity, Zap, Thermometer, Clock, ShieldCheck, AlertCircle } from 'lucide-react';
import { useSolarData } from '../hooks/useSolarData';
import solarImg from '../assets/solar_diagnostics.png';
import imgRealtime from '../assets/voltage_bg.png';
import imgEfficiency from '../assets/current_bg.png';
import imgFault from '../assets/power_bg.png';
import imgAlerts from '../assets/temp_bg.png';

const LiveMonitoring = () => {
  const { metrics, history, isLiveConnected, useSimulation, toggleSimulation } = useSolarData();

  const data = {
    voltage: (metrics?.panel_voltage ?? 230.5).toFixed(1),
    current: (metrics?.panel_current ?? 4.82).toFixed(2),
    power: (metrics?.actual_power_w ?? 1111.0).toFixed(0),
    temp: (metrics?.panel_temperature ?? 32.4).toFixed(1),
    timestamp: new Date().toLocaleTimeString()
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">Live System Feed</h1>
          <p className="text-slate-400 flex items-center mt-2 font-medium text-xs sm:text-sm">
            <Clock size={16} className="mr-2 text-amber-400" /> 
            Last heartbeat: <span className="ml-1 text-slate-200 font-mono bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">{data.timestamp}</span>
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive Simulation Switcher */}
          <button 
            onClick={toggleSimulation}
            className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all duration-300 flex items-center space-x-2 ${
              useSimulation 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${useSimulation ? 'bg-amber-400 animate-pulse' : 'bg-slate-600'}`} />
            <span>{useSimulation ? "Simulator Active" : "Simulator Paused"}</span>
          </button>

          <div className="flex items-center space-x-3 bg-slate-900 border border-emerald-500/30 px-5 py-2.5 rounded-2xl shadow-lg">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="font-bold text-emerald-400 text-xs tracking-wide uppercase">
              {isLiveConnected ? "Firebase Live Active" : "Simulation Stream"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Real-time Sensor Data Display */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StatCard 
            title="Line Voltage" 
            value={`${data.voltage} V`} 
            icon={<Zap size={22} className="text-amber-400" />} 
            trend="+0.2%"
            trendColor="text-emerald-400"
            image={imgRealtime}
            glowColor="bg-amber-500"
            borderHover="hover:border-amber-500/30 hover:shadow-amber-500/5"
          />
          <StatCard 
            title="Load Current" 
            value={`${data.current} A`} 
            icon={<Activity size={22} className="text-sky-400" />} 
            trend="Stable"
            trendColor="text-sky-400"
            image={imgEfficiency}
            glowColor="bg-sky-500"
            borderHover="hover:border-sky-500/30 hover:shadow-sky-500/5"
          />
          <StatCard 
            title="Active Power" 
            value={`${data.power} W`} 
            icon={<Zap size={22} className="text-indigo-400" />} 
            trend="Nominal"
            trendColor="text-emerald-400"
            image={imgFault}
            glowColor="bg-indigo-500"
            borderHover="hover:border-indigo-500/30 hover:shadow-indigo-500/5"
          />
          <StatCard 
            title="System Temp" 
            value={`${data.temp} °C`} 
            icon={<Thermometer size={22} className="text-rose-400" />} 
            trend="Safe"
            trendColor="text-emerald-400"
            image={imgAlerts}
            glowColor="bg-rose-500"
            borderHover="hover:border-rose-500/30 hover:shadow-rose-500/5"
          />
        </div>

        {/* Live Power Curve Chart */}
        <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between">
          <h3 className="text-base font-bold text-white mb-4">Live Telemetry Diagnostics</h3>
          
          {/* Active Diagnostic Image */}
          <div className="relative h-36 rounded-2xl overflow-hidden mb-4 border border-slate-800">
            <img src={solarImg} alt="Solar Diagnostic Monitoring" className="w-full h-full object-cover opacity-75 hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-3 left-3 flex items-center space-x-2 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Active Site Feed</span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Visual Indicators */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800/80 space-y-4 shadow-inner">
              {/* Performance Ratio */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Performance Ratio:
                  </span>
                  <strong className="text-amber-400 font-bold">{(metrics?.performance_ratio_pr ?? 84).toFixed(1)}%</strong>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.min(100, metrics?.performance_ratio_pr ?? 84)}%` }}
                  />
                </div>
              </div>

              {/* Soiling Index */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Soiling Index:
                  </span>
                  <strong className="text-orange-400 font-bold">{(metrics?.soiling_index_percent ?? 12).toFixed(1)}%</strong>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.min(100, metrics?.soiling_index_percent ?? 12)}%` }}
                  />
                </div>
              </div>

              {/* Health Score */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Health Score:
                  </span>
                  <strong className="text-emerald-400 font-bold">{(metrics?.health_score ?? 92)} / 100</strong>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 rounded-full transition-all duration-1000" 
                    style={{ width: `${metrics?.health_score ?? 92}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Hardware Information details */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800/80 space-y-3.5 shadow-inner">
              <div className="flex justify-between items-center text-[11px] border-b border-slate-900 pb-2">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  Site Gateway:
                </span>
                <strong className="text-slate-200">{metrics?.site_id || "SURYA-P2-IND-001"}</strong>
              </div>
              
              <div className="flex justify-between items-center text-[11px] border-b border-slate-900 pb-2">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-indigo-400" />
                  Wi-Fi Signal (RSSI):
                </span>
                <strong className="text-sky-400 font-mono">{metrics?.wifi_rssi || -43} dBm</strong>
              </div>

              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  System Uptime:
                </span>
                <strong className="text-slate-200 font-mono">{metrics?.system_uptime || "14d 08h 32m"}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Log Table */}
      <div className="bg-slate-900 rounded-3xl shadow-xl border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 bg-slate-900/90 flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">Recent System Events</h3>
          <span className="text-xs text-slate-400 font-mono">Auto-Syncing</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-950 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Log Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              <LogEntry time={data.timestamp} status="Normal" message={`Telemetry heartbeat nominal. Power=${data.power}W, Voltage=${data.voltage}V`} />
              <LogEntry time="12:44:10" status="Normal" message="Voltage stabilized at 230V" />
              <LogEntry time="12:30:05" status="Alert" message="Temporary fluctuation in load current detected in phase A" />
              <LogEntry time="11:15:00" status="Normal" message="System heartbeat connected via Firebase RTDB stream" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Reusable Components with enhanced Tailwind
const StatCard = ({ title, value, icon, trend, trendColor, image, glowColor, borderHover }) => (
  <div className={`relative bg-slate-950 border border-slate-900 ${borderHover} p-6 rounded-3xl overflow-hidden group flex flex-col justify-between min-h-[170px] transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-950/80`}>
    
    {/* Background Image Layer */}
    {image && (
      <>
        <img 
          src={image} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700 pointer-events-none z-0" 
        />
        {/* Sleek Dark Vignette / Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-950/30 to-slate-950/70 z-0" />
        <div className="absolute inset-0 bg-slate-950/10 backdrop-blur-[0.5px] z-0" />
      </>
    )}

    {/* Soft Accent Radial Glow */}
    <div className={`absolute -right-6 -bottom-6 w-36 h-36 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-700 ${glowColor} z-0`} />

    {/* Content Wrapper */}
    <div className="relative z-10 flex justify-between items-start mb-6">
      <div className="p-3 bg-slate-900/95 rounded-2xl border border-slate-800/60 group-hover:bg-slate-900 group-hover:border-slate-700/50 transition-colors">
        {icon}
      </div>
      <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-slate-900/95 border border-slate-800 ${trendColor}`}>
        {trend}
      </span>
    </div>

    <div className="relative z-10">
      <h3 className="text-slate-350 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">{title}</h3>
      <p className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-300">
        {value}
      </p>
    </div>
  </div>
);

const LogEntry = ({ time, status, message }) => (
  <tr className="text-slate-300 hover:bg-slate-900/40 hover:text-white transition-all duration-200">
    <td className="px-6 py-4 font-mono text-[11px] text-slate-500 tracking-wider">{time}</td>
    <td className="px-6 py-4">
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
        status === 'Normal' 
          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
      }`}>
        <span className={`w-1.5 h-1.5 rounded-full ${status === 'Normal' ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'}`} />
        {status}
      </span>
    </td>
    <td className="px-6 py-4 font-medium text-slate-300 text-xs">{message}</td>
  </tr>
);

export default LiveMonitoring;
