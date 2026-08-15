import React from 'react';
import { Wifi, Cpu, Activity, AlertTriangle, ShieldCheck, Zap, Radio, RefreshCw, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SystemHeader({ metrics, isLiveConnected, useSimulation, toggleSimulation }) {
  const { currentUser } = useAuth();
  const wifiRssi = metrics?.wifi_rssi ?? -43;

  // Wi-Fi signal calculation (-43 dBm = Strong, -80 dBm = Weak)
  const getWifiQuality = (rssi) => {
    if (rssi >= -50) return { label: 'Strong', bars: 4, color: 'text-emerald-400', border: 'border-emerald-500/30' };
    if (rssi >= -65) return { label: 'Good', bars: 3, color: 'text-sky-400', border: 'border-sky-500/30' };
    if (rssi >= -75) return { label: 'Fair', bars: 2, color: 'text-amber-400', border: 'border-amber-500/30' };
    return { label: 'Weak', bars: 1, color: 'text-rose-400', border: 'border-rose-500/30' };
  };

  const wifiInfo = getWifiQuality(wifiRssi);

  // Alert Badge Styling
  const getAlertBadge = (level) => {
    switch (level) {
      case 'CRITICAL':
        return {
          label: 'CRITICAL ALERT',
          color: 'bg-rose-500/10 text-rose-400 border-rose-500/40 shadow-rose-500/20',
          icon: <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
        };
      case 'WARNING':
        return {
          label: 'WARNING DETECTED',
          color: 'bg-amber-500/10 text-amber-400 border-amber-500/40 shadow-amber-500/20',
          icon: <AlertTriangle className="w-4 h-4 text-amber-400 animate-bounce" />
        };
      default:
        return {
          label: 'SYSTEM OPTIMAL',
          color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40 shadow-emerald-500/20',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />
        };
    }
  };

  const alertBadge = getAlertBadge(metrics?.alert_level);

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 p-4 md:p-6 sticky top-0 z-40 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        
        {/* Site ID & Main System Branding */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25 ring-2 ring-amber-400/30">
            <Zap className="w-7 h-7 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-400/10 text-amber-400 border border-amber-400/30">
                TEAM SURYA
              </span>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                Project P2 <span className="text-slate-500 font-normal text-base">| Diagnostics</span>
              </h1>
            </div>
            <p className="text-slate-400 text-xs font-mono mt-0.5 flex items-center gap-2">
              <span>Site: <strong className="text-slate-200">{metrics?.site_id || "SURYA-P2-IND-001"}</strong></span>
              <span className="text-slate-600">•</span>
              <span>Array Zone 4 (Rajasthan Hub)</span>
            </p>
          </div>
        </div>

        {/* System Status Indicators & Telemetry Telemetry Status */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Connection Status Indicator */}
          <div className="flex items-center space-x-2 bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800">
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${metrics?.device_status === 'ONLINE' ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${metrics?.device_status === 'ONLINE' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            </span>
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-slate-400 leading-none">IoT Hardware</div>
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                <span>{metrics?.device_status || "ONLINE"}</span>
                <span className="text-[10px] text-slate-400">({metrics?.comm_status || "CONNECTED"})</span>
              </div>
            </div>
          </div>

          {/* Wi-Fi Signal Strength Gauge */}
          <div className={`flex items-center space-x-2.5 bg-slate-950/80 px-3.5 py-2 rounded-xl border ${wifiInfo.border}`}>
            <Wifi className={`w-4 h-4 ${wifiInfo.color}`} />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-slate-400 leading-none">Wi-Fi RSSI</div>
              <div className={`text-xs font-bold ${wifiInfo.color} flex items-center gap-1 mt-0.5`}>
                <span>{wifiRssi} dBm</span>
                <span className="text-[10px] text-slate-400 font-normal">({wifiInfo.label})</span>
              </div>
            </div>
          </div>

          {/* System Uptime */}
          <div className="hidden sm:flex items-center space-x-2 bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800">
            <Cpu className="w-4 h-4 text-sky-400" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-slate-400 leading-none">Uptime</div>
              <div className="text-xs font-mono font-bold text-sky-300 mt-0.5">{metrics?.system_uptime || "14d 08h 32m"}</div>
            </div>
          </div>

          {/* Global Alert Badge */}
          <div className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border shadow-lg ${alertBadge.color}`}>
            {alertBadge.icon}
            <span className="text-xs font-black tracking-wider uppercase">{alertBadge.label}</span>
          </div>

          {/* Data Source Stream Switcher */}
          <button
            onClick={toggleSimulation}
            title={useSimulation ? "Switching to Live Firebase Hardware Feed" : "Switching to Simulated Stream"}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-700 transition"
          >
            <Radio className={`w-3.5 h-3.5 ${useSimulation ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`} />
            <span>{useSimulation ? "Simulated IoT" : "Firebase RTDB"}</span>
            <RefreshCw className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {/* User Profile Info */}
          {currentUser && (
            <div className="hidden xl:flex items-center space-x-2 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/60 text-xs">
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-300 font-medium">{currentUser.displayName}</span>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
