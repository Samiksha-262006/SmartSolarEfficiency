import React, { useState } from 'react';
import { useSolarData } from '../hooks/useSolarData';
import { useAuth } from '../context/AuthContext';
import FaultAlertConsole from '../components/FaultAlertConsole';
import { ShieldAlert, AlertTriangle, Clock, CheckCircle, FileSpreadsheet } from 'lucide-react';

export default function AlertsPage() {
  const { metrics } = useSolarData();
  const { isTechOrAdmin } = useAuth();

  const isCritical = metrics?.alert_level === 'CRITICAL';
  const isWarning = metrics?.alert_level === 'WARNING';

  const highCount = isCritical ? 2 : 1;
  const mediumCount = isWarning ? 2 : 1;
  const lowCount = 1;
  const totalCount = highCount + mediumCount + lowCount;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <span className="p-2 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <ShieldAlert className="w-7 h-7 stroke-[2.5]" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">System Fault & Work-Order Center</h1>
              <p className="text-slate-400 text-xs mt-0.5">
                Real-time ML fault classification, revenue loss impact calculator, and field ticket dispatch
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 bg-slate-900 px-4 py-2 rounded-2xl border border-slate-800 text-xs">
          <span className="text-slate-400">Global Alert Level:</span>
          <strong className={`font-bold uppercase tracking-wider ${isCritical ? 'text-rose-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'}`}>
            {metrics?.alert_level || "NORMAL"}
          </strong>
        </div>
      </div>

      {/* Stats Row (Vaishnavi Priority Cards + Total Stats) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/90 border border-rose-500/30 p-4 rounded-2xl flex items-center justify-between shadow-xl">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🚨</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">High Priority</p>
                <h2 className="text-xl font-black text-rose-400">{highCount} Alert{highCount > 1 ? 's' : ''}</h2>
              </div>
            </div>
            <span className="text-[10px] bg-rose-500/20 text-rose-300 font-extrabold px-2 py-0.5 rounded-lg border border-rose-500/30">
              Critical
            </span>
          </div>

          <div className="bg-slate-900/90 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between shadow-xl">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">⏳</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Medium Priority</p>
                <h2 className="text-xl font-black text-amber-400">{mediumCount} Alert{mediumCount > 1 ? 's' : ''}</h2>
              </div>
            </div>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-extrabold px-2 py-0.5 rounded-lg border border-amber-500/30">
              Attention
            </span>
          </div>

          <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl flex items-center justify-between shadow-xl">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Low Priority</p>
                <h2 className="text-xl font-black text-emerald-400">{lowCount} Alert</h2>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-extrabold px-2 py-0.5 rounded-lg border border-emerald-500/30">
              Nominal
            </span>
          </div>

          <div className="bg-slate-900/90 border border-sky-500/30 p-4 rounded-2xl flex items-center justify-between shadow-xl">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📋</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Total Active</p>
                <h2 className="text-xl font-black text-sky-400">{totalCount} Notifications</h2>
              </div>
            </div>
            <span className="text-[10px] bg-sky-500/20 text-sky-300 font-extrabold px-2 py-0.5 rounded-lg border border-sky-500/30">
              Filtered
            </span>
          </div>
      </div>
      {/* Main Fault Console & Work-Order Generation */}
      <div className="min-h-[600px]">
        <FaultAlertConsole metrics={metrics} />
      </div>

    </div>
  );
}
