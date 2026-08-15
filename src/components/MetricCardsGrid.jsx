import React from 'react';
import { Zap, Activity, Droplets, Sun, TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Thermometer, ShieldAlert } from 'lucide-react';

export default function MetricCardsGrid({ metrics }) {
  const actualPowerW = metrics?.actual_power_w ?? 850;
  const expectedPowerW = metrics?.expected_power_w ?? 980;
  const powerLossW = metrics?.power_loss_w ?? 130;
  const pr = metrics?.performance_ratio_pr ?? 86.7;
  const soiling = metrics?.soiling_index_percent ?? 12.4;
  const healthScore = metrics?.health_score ?? 91;
  const irradiance = metrics?.irradiance_wm2 ?? 890;
  const cellTemp = metrics?.panel_temperature ?? 43.2;

  // Power output comparison ratio percentage
  const powerRatioPercent = expectedPowerW > 0 ? Math.round((actualPowerW / expectedPowerW) * 100) : 0;
  const isPrCompliant = pr >= 80.0; // IEC 61724 Target >= 80%

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-6">
      
      {/* CARD 1: Power Output & Forecast */}
      <div className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-amber-500/10 hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all z-0"></div>
        <div className="relative z-10 flex justify-between items-start mb-3">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Power Output vs Forecast</span>
            <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-1">
              <span>{actualPowerW}</span>
              <span className="text-sm font-semibold text-amber-400">W</span>
            </div>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400">
            <Zap className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="relative z-10 space-y-2 mt-4 text-xs font-medium text-slate-300 border-t border-slate-800/80 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Model Forecast:</span>
            <span className="font-bold text-slate-200">{expectedPowerW} W</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Estimated Power Loss:</span>
            <span className={`font-bold ${powerLossW > 100 ? 'text-rose-400' : 'text-slate-200'}`}>
              -{powerLossW} W
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
            <div 
              className="bg-gradient-to-r from-amber-500 to-amber-300 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, powerRatioPercent)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* CARD 2: Performance Ratio (PR) */}
      <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/40 p-5 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-emerald-500/10 hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all z-0"></div>
        <div className="relative z-10 flex justify-between items-start mb-3">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Performance Ratio (PR)</span>
            <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-1">
              <span>{pr}</span>
              <span className="text-sm font-semibold text-emerald-400">%</span>
            </div>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
            <Activity className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="relative z-10 mt-4 border-t border-slate-800/80 pt-3">
          {/* IEC 61724 Compliance Badge */}
          <div className={`flex items-center space-x-2 p-2 rounded-xl text-xs font-bold ${
            isPrCompliant 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            {isPrCompliant ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />}
            <span className="truncate">
              {isPrCompliant ? "IEC 61724 Compliant (≥80% Target)" : "Sub-optimal PR (<80% Target)"}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Target PR Benchmark: <strong className="text-slate-200">80.0%</strong>
          </p>
        </div>
      </div>

      {/* CARD 3: Soiling & Health Score */}
      <div className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 p-5 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-sky-500/10 hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-all z-0"></div>
        <div className="relative z-10 flex justify-between items-start mb-3">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Soiling & Health Score</span>
            <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-2">
              <span>{healthScore}</span>
              <span className="text-xs font-semibold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-md">/100</span>
            </div>
          </div>
          <div className="p-3 bg-sky-500/10 rounded-xl border border-sky-500/20 text-sky-400">
            <Droplets className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="relative z-10 space-y-2 mt-4 text-xs font-medium text-slate-300 border-t border-slate-800/80 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Soiling Loss Index:</span>
            <span className={`font-bold ${soiling > 20 ? 'text-amber-400' : 'text-sky-300'}`}>
              {soiling}%
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">System Health Status:</span>
            <span className={`font-bold ${healthScore > 85 ? 'text-emerald-400' : healthScore > 70 ? 'text-amber-400' : 'text-rose-400'}`}>
              {healthScore > 85 ? 'Optimal' : healthScore > 70 ? 'Moderate Dirt' : 'Action Needed'}
            </span>
          </div>
        </div>
      </div>

      {/* CARD 4: Irradiance & Cell Temp */}
      <div className="bg-slate-900 border border-slate-800 hover:border-rose-500/40 p-5 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-rose-500/10 hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all z-0"></div>
        <div className="relative z-10 flex justify-between items-start mb-3">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Irradiance & Cell Temp</span>
            <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-1">
              <span>{irradiance}</span>
              <span className="text-sm font-semibold text-amber-400">W/m²</span>
            </div>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400">
            <Sun className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="relative z-10 space-y-2 mt-4 text-xs font-medium text-slate-300 border-t border-slate-800/80 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-rose-400" /> Panel Temperature:
            </span>
            <span className="font-bold text-rose-300">{cellTemp} °C</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Solar Flux Intensity:</span>
            <span className="font-bold text-slate-200">
              {irradiance > 800 ? 'High' : irradiance > 400 ? 'Moderate' : 'Low'}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}
