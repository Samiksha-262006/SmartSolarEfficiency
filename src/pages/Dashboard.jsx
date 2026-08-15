import React from 'react';
import { Link } from 'react-router-dom';
import { useSolarData } from '../hooks/useSolarData';
import SystemHeader from '../components/SystemHeader';
import MetricCardsGrid from '../components/MetricCardsGrid';
import SolarChartsSection from '../components/SolarChartsSection';
import WeatherWidget from '../components/WeatherWidget';
import { Zap, Sun, ShieldAlert, ArrowRight, Activity, Layers } from 'lucide-react';

export default function Dashboard() {
  const { metrics, history, isLiveConnected, useSimulation, toggleSimulation } = useSolarData();

  const isCritical = metrics?.alert_level === 'CRITICAL';
  const isWarning = metrics?.alert_level === 'WARNING';
  const iotVoltage = metrics?.panel_voltage ?? 230.5;
  const iotCurrent = metrics?.panel_current ?? 4.85;
  const iotPowerW = iotVoltage * iotCurrent;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 pb-16">
      
      {/* 1. System Header & Live Realtime Firebase Status */}
      <SystemHeader
        metrics={metrics}
        isLiveConnected={isLiveConnected}
        useSimulation={useSimulation}
        toggleSimulation={toggleSimulation}
      />

      {/* Main Executive Summary Canvas */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 pt-6 space-y-8">
        
        {/* 2. Primary Executive KPI Cards Grid (Deduplicated 4 Key Cards) */}
        <MetricCardsGrid metrics={metrics} />

        {/* 3. IoT Voltage & Current vs Weather API Quick Comparator Banner */}
        <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-sky-500/10 border border-amber-500/30 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Zap className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white tracking-tight">IoT Hardware Feed vs Live Weather Satellite</h2>
            </div>
            <p className="text-slate-300 text-xs max-w-2xl leading-relaxed">
              Measured IoT Sensors: <strong className="text-amber-400">{iotVoltage.toFixed(1)}V</strong> Line Voltage & <strong className="text-sky-400">{iotCurrent.toFixed(2)}A</strong> Load Current ({iotPowerW.toFixed(0)}W). Compared directly against local Open-Meteo solar flux.
            </p>
          </div>

          <Link
            to="/weather-comparison"
            className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl shadow-lg shadow-amber-500/20 transition flex-shrink-0"
          >
            <span>Open Comparative Hub</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>

        {/* 4. Priority Alert Status Ticker (Vaishnavi Priority Cards) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">Active System Fault Overview</h2>
            </div>
            <Link to="/alerts" className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1">
              View Work-Order Center <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/90 border border-rose-500/30 p-4.5 rounded-2xl flex items-center justify-between shadow-xl">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🚨</span>
                <div>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">High Priority</p>
                  <h3 className="text-lg font-black text-rose-400">{isCritical ? "2 Active Faults" : "1 Critical Alert"}</h3>
                </div>
              </div>
              <span className="text-[10px] bg-rose-500/20 text-rose-300 font-extrabold px-2.5 py-1 rounded-lg">Critical</span>
            </div>

            <div className="bg-slate-900/90 border border-amber-500/30 p-4.5 rounded-2xl flex items-center justify-between shadow-xl">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⏳</span>
                <div>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Medium Priority</p>
                  <h3 className="text-lg font-black text-amber-400">{isWarning ? "2 Warning Alerts" : "1 Soiling Alert"}</h3>
                </div>
              </div>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 font-extrabold px-2.5 py-1 rounded-lg">Attention</span>
            </div>

            <div className="bg-slate-900/90 border border-emerald-500/30 p-4.5 rounded-2xl flex items-center justify-between shadow-xl">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">✅</span>
                <div>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Low Priority</p>
                  <h3 className="text-lg font-black text-emerald-400">1 Grid Export Alert</h3>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-extrabold px-2.5 py-1 rounded-lg">Nominal</span>
            </div>
          </div>
        </div>

        {/* 5. All Charts: Line, Bar, Pie, Radial, Area, Stacked */}
        <SolarChartsSection history={history} metrics={metrics} singleGraph={true} />

        {/* 6. Environmental Weather API Widget */}
        <WeatherWidget />

      </main>
    </div>
  );
}
