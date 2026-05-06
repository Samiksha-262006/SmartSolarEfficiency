import React, { useState, useEffect } from 'react';
import { Activity, Zap, Thermometer, Clock } from 'lucide-react';

const Livemonitoring = () => {
  // Simulating live data updates
  const [data, setData] = useState({
    voltage: 230.5,
    current: 4.82,
    power: 1111.0,
    temp: 32.4,
    timestamp: new Date().toLocaleTimeString()
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        voltage: (230 + Math.random() * 2).toFixed(2),
        current: (4.5 + Math.random() * 0.5).toFixed(2),
        power: (1100 + Math.random() * 20).toFixed(1),
        temp: (32 + Math.random() * 0.5).toFixed(1),
        timestamp: new Date().toLocaleTimeString()
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Live System Feed</h1>
          <p className="text-slate-500 flex items-center mt-2 font-medium">
            <Clock size={18} className="mr-2 text-blue-500" /> 
            Last heartbeat: <span className="ml-1 text-slate-800">{data.timestamp}</span>
          </p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white border border-emerald-100 shadow-sm px-5 py-2.5 rounded-2xl">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="font-bold text-emerald-700 text-sm tracking-wide uppercase">System Active</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Real-time Sensor Data Display */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StatCard 
            title="Line Voltage" 
            value={`${data.voltage} V`} 
            icon={<Zap size={22} className="text-amber-500" />} 
            trend="+0.2%"
            trendColor="text-emerald-600"
          />
          <StatCard 
            title="Load Current" 
            value={`${data.current} A`} 
            icon={<Activity size={22} className="text-blue-500" />} 
            trend="Stable"
            trendColor="text-blue-600"
          />
          <StatCard 
            title="Active Power" 
            value={`${data.power} W`} 
            icon={<Zap size={22} className="text-indigo-500" />} 
            trend="Nominal"
            trendColor="text-emerald-600"
          />
          <StatCard 
            title="System Temp" 
            value={`${data.temp} °C`} 
            icon={<Thermometer size={22} className="text-rose-500" />} 
            trend="Safe"
            trendColor="text-emerald-600"
          />
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col min-h-[350px]">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Live Power Curve</h3>
          <div className="flex-grow bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 text-sm px-6 text-center leading-relaxed">
            <p>Member 7:<br/>Insert Chart.js or Recharts component here.</p>
          </div>
        </div>
      </div>

      {/* Activity Log Table */}
      <div className="mt-10 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white">
          <h3 className="text-lg font-bold text-slate-800">Recent System Events</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">Time</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Log Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <LogEntry time="12:44:10" status="Normal" message="Voltage stabilized at 230V" />
              <LogEntry time="12:30:05" status="Alert" message="Temporary fluctuation in load current detected in phase A" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Reusable Components with enhanced Tailwind
const StatCard = ({ title, value, icon, trend, trendColor }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-200 transition-all duration-300 group">
    <div className="flex justify-between items-start mb-6">
      <div className="p-3.5 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-slate-50 ${trendColor}`}>
        {trend}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-semibold mb-1">{title}</h3>
    <p className="text-3xl font-black text-slate-900 tracking-tight">{value}</p>
  </div>
);

const LogEntry = ({ time, status, message }) => (
  <tr className="text-slate-700 hover:bg-slate-50/50 transition-colors">
    <td className="px-8 py-5 font-mono text-xs font-medium text-slate-400">{time}</td>
    <td className="px-8 py-5">
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
        status === 'Normal' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
      }`}>
        {status}
      </span>
    </td>
    <td className="px-8 py-5 text-sm font-medium">{message}</td>
  </tr>
);

export default Livemonitoring;