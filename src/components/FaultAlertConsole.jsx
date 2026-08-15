import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Wrench, IndianRupee, Filter, ArrowUpRight, CheckCircle2, AlertOctagon, Clock } from 'lucide-react';
import WorkOrderModal from './WorkOrderModal';
import { useAuth } from '../context/AuthContext';

export default function FaultAlertConsole({ metrics }) {
  const { isTechnician, isTechOrAdmin } = useAuth();
  const [filterLevel, setFilterLevel] = useState('ALL'); // 'ALL' | 'CRITICAL' | 'WARNING' | 'NORMAL'
  const [ppaRate, setPpaRate] = useState(7.5); // Default PPA tariff rate ₹7.50 / kWh
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFault, setSelectedFault] = useState(null);

  // Financial Loss calculation in ₹/day:
  // Loss (W) / 1000 = Loss (kW)
  // Loss (kW) * 8 Peak Sun Hours = kWh lost per day
  // kWh lost * PPA Tariff Rate (₹/kWh) = ₹ loss per day
  const powerLossW = metrics?.power_loss_w ?? 145;
  const dailyKwhLost = (powerLossW / 1000) * 8;
  const dailyLossInr = Math.round(dailyKwhLost * ppaRate * 10) / 10;
  const monthlyLossInr = Math.round(dailyLossInr * 30);

  // Sample alerts log synthesized dynamically from live telemetry and history
  const alertsList = [
    {
      id: "ALT-904",
      timestamp: "Just Now",
      level: metrics?.alert_level || "WARNING",
      fault_type: metrics?.fault_type || "Soiling Accumulation",
      location: "Array Zone 4 - Strings 12-16",
      details: `Dust accumulation causing ${metrics?.soiling_index_percent || 14.2}% power attenuation. Efficiency reduced.`,
      actionable: true
    },
    {
      id: "ALT-898",
      timestamp: "12m ago",
      level: "WARNING",
      fault_type: "Partial Shading / Cloud Cover",
      location: "Array Zone 2 - West Facing Panels",
      details: "Temporary irradiance drop to 640 W/m². Expected recovery within 30 minutes.",
      actionable: false
    },
    {
      id: "ALT-882",
      timestamp: "1h 45m ago",
      level: "CRITICAL",
      fault_type: "Inverter Undervoltage Warning",
      location: "Central Inverter Station B",
      details: "DC bus voltage dropped below 21.0V threshold during high thermal load.",
      actionable: true
    },
    {
      id: "ALT-870",
      timestamp: "3h 10m ago",
      level: "NORMAL",
      fault_type: "System Heartbeat OK",
      location: "SiteSURYA-P2 Gateway",
      details: "All telemetry nodes operating nominal. Firmware v2.4.1 online.",
      actionable: false
    }
  ];

  const filteredAlerts = alertsList.filter(a => filterLevel === 'ALL' || a.level === filterLevel);

  const getLevelBadge = (level) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'WARNING':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
  };

  const openWorkOrder = (alert) => {
    setSelectedFault(alert || { fault_type: metrics?.fault_type || "Soiling Accumulation" });
    setIsModalOpen(true);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col h-full">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <AlertOctagon className="w-5 h-5 stroke-[2.5]" />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">Fault Diagnostics & Alert Console</h2>
          </div>
          <p className="text-slate-400 text-xs mt-1">
            Real-time ML Fault Classification & Revenue Loss Estimation
          </p>
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <Filter className="w-3.5 h-3.5 text-slate-500 ml-2" />
          {['ALL', 'CRITICAL', 'WARNING', 'NORMAL'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-2.5 py-1 rounded-lg transition ${filterLevel === lvl
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* FINANCIAL LOSS CALCULATOR BANNER */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-4 mb-6 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400">
              <IndianRupee className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Financial Loss Calculator</span>
              <div className="text-2xl font-black text-white flex items-baseline gap-1 mt-0.5">
                <span>₹{dailyLossInr}</span>
                <span className="text-xs text-slate-400 font-normal">/ day</span>
                <span className="text-xs text-slate-500 ml-2">(~₹{monthlyLossInr}/mo)</span>
              </div>
            </div>
          </div>

          {/* Interactive Tariff Input */}
          <div className="flex items-center space-x-3 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs">
            <label className="text-slate-400">PPA Tariff Rate:</label>
            <div className="flex items-center space-x-1">
              <span className="text-slate-400">₹</span>
              <input
                type="number"
                step="0.5"
                min="1"
                max="20"
                value={ppaRate}
                onChange={(e) => setPpaRate(Number(e.target.value))}
                className="w-14 bg-slate-950 text-amber-400 font-bold text-center rounded-lg border border-slate-700 px-1 py-0.5 focus:outline-none"
              />
              <span className="text-slate-400">/ kWh</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Alerts List */}
      <div className="space-y-3 flex-grow overflow-y-auto max-h-[350px] pr-1">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 p-4 rounded-2xl transition space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${getLevelBadge(alert.level)}`}>
                  {alert.level}
                </span>
                <h4 className="text-xs font-bold text-slate-200">{alert.fault_type}</h4>
              </div>
              <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-600" />
                {alert.timestamp}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {alert.details}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-[11px]">
              <span className="text-slate-500 font-mono">{alert.location}</span>

              {!isTechOrAdmin && alert.actionable && (
                <button
                  onClick={() => openWorkOrder(alert)}
                  className="flex items-center space-x-1 text-amber-400 hover:text-amber-300 font-bold transition group-hover:underline"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Generate Cleaning Work Order</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {!isTechOrAdmin && (
        <div className="mt-4 pt-4 border-t border-slate-800/50">
          <button
            onClick={() => openWorkOrder()}
            className="w-full flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 py-3 rounded-xl font-bold transition-all shadow-lg shadow-amber-500/20"
          >
            <Wrench className="w-4 h-4" />
            <span>Generate Field Work Order Ticket</span>
          </button>
        </div>
      )}



      {/* Work Order Modal */}
      <WorkOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        metrics={metrics}
        faultDetails={selectedFault}
      />

    </div>
  );
}
