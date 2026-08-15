import React, { useState } from 'react';
import { Zap, ShieldCheck, Activity, Award, BarChart3, ChevronRight, Layers, FileText, CheckCircle2, DollarSign, TrendingUp, Sun, CloudRain } from 'lucide-react';

const USE_CASES = [
  {
    id: "UC-1",
    title: "Soiling Loss Detection & Cleaning Alert",
    category: "Yield Recovery",
    description: "PR for a panel string drops from 0.82 to 0.72 over 4 sunny days with no rain. The system identifies this as soiling loss and calculates daily yield loss in kWh. It generates a cleaning work order with estimated revenue recovery on the dashboard.",
    metrics: "Yield Recovery: +8–12%",
    icon: <Sun className="w-5 h-5 text-amber-400" />
  },
  {
    id: "UC-2",
    title: "Inverter Fault Isolation",
    category: "Hardware Reliability",
    description: "A string's power output drops to near-zero while irradiance is high. The system flags 'Inverter Fault' with 97% confidence and identifies the specific inverter ID from the panel-string mapping. Maintenance receives an immediate push notification.",
    metrics: "Fault Resolution Time: < 30 mins",
    icon: <Zap className="w-5 h-5 text-rose-400" />
  },
  {
    id: "UC-3",
    title: "Hourly Energy Yield Forecasting",
    category: "Grid Compliance",
    description: "The XGBoost forecaster uses the next-hour irradiance forecast from Weather API to predict energy output. The grid operator uses this to schedule dispatch commitments, reducing curtailment penalties.",
    metrics: "Forecast MAPE ≤ 10%",
    icon: <BarChart3 className="w-5 h-5 text-sky-400" />
  },
  {
    id: "UC-4",
    title: "Long-Term Degradation Monitoring",
    category: "Asset Health",
    description: "The analytics layer tracks year-over-year PR decline per panel. Panels degrading faster than 1%/year are flagged for warranty review. A trend chart shows the degradation curve per panel over the installation's lifetime.",
    metrics: "IEC 61724 Validation Standard",
    icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
  },
  {
    id: "UC-5",
    title: "Shading Event Detection",
    category: "Spatial Analytics",
    description: "A time-of-day analysis reveals that Panel Row 3 consistently shows PR drops between 07:00–09:00. The system identifies this as a recurring shading event (nearby structure or tree). The site owner receives a shading impact report.",
    metrics: "Spatial Classification: 99% Accuracy",
    icon: <CloudRain className="w-5 h-5 text-indigo-400" />
  },
  {
    id: "UC-6",
    title: "Performance Comparison Across Sites",
    category: "Portfolio Management",
    description: "An O&M contractor managing 5 solar farms compares average PR across all sites in a single dashboard view. Underperforming sites are ranked by cumulative yield loss, helping the contractor prioritize their maintenance crews.",
    metrics: "Multi-Park Portfolio Diagnostics",
    icon: <Layers className="w-5 h-5 text-purple-400" />
  },
  {
    id: "UC-7",
    title: "Revenue Loss Quantification",
    category: "Financial Executive Reporting",
    description: "For each detected fault event, the system calculates estimated revenue loss (kWh lost × tariff rate) and cumulative monthly loss. The business dashboard presents this in ₹ terms for management reporting.",
    metrics: "Quantified Revenue Loss in ₹",
    icon: <DollarSign className="w-5 h-5 text-emerald-400" />
  },
  {
    id: "UC-8",
    title: "Net Metering Optimization",
    category: "Grid Feed-In Optimization",
    description: "By forecasting excess generation hours, the system advises on optimal times to feed surplus power to the grid for maximum net metering credits, integrated with the grid connection schedule.",
    metrics: "Max Net Credit Tariff Optimization",
    icon: <Award className="w-5 h-5 text-amber-400" />
  }
];

export default function DetailsPage() {
  const [activeTab, setActiveTab] = useState(USE_CASES[0]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">
      
      {/* Brand Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 rounded-3xl p-8 shadow-2xl text-slate-950 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-950/20 px-3 py-1 rounded-full text-xs font-black tracking-widest text-slate-950 uppercase">
            <span>Project P2 Pitch & Executive Architecture</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-950">
            Smart Solar Energy Performance Diagnostics
          </h1>
          <p className="text-slate-900 font-bold text-sm max-w-3xl leading-relaxed">
            Performance Ratio Computation • Machine Learning Fault Detection • Energy Yield Forecasting
          </p>
        </div>
      </div>

      {/* Executive Summary Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-4">
          <FileText className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white tracking-tight">1. Executive Objective & Performance Overview</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Problem Solved</span>
            <p className="text-slate-200 leading-relaxed font-medium">
              Undetected soiling and hardware faults silently reduce solar energy yield by 10–30%. Manual performance checks are infrequent and miss rapid fault onset.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">Core Output</span>
            <p className="text-slate-200 leading-relaxed font-medium">
              Real-time PR per panel, ML fault type classification (Healthy / Soiling / Shading / Inverter Fault / Degradation), and hourly energy yield forecasting.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Primary Users</span>
            <p className="text-slate-200 leading-relaxed font-medium">
              Solar farm operators, O&M contractors, EPC project managers, grid planning teams.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Success Metrics</span>
            <p className="text-slate-200 leading-relaxed font-medium">
              Forecast MAPE ≤ 10%; Fault detection Recall ≥ 0.85; PR computation validated against IEC 61724 standard.
            </p>
          </div>

        </div>
      </div>

      {/* Interactive Use Cases Presentation Grid */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">3. System Core Use Cases (UC-1 to UC-8)</h2>
            <p className="text-slate-400 text-xs mt-1">Select any use case to inspect operational walkthrough for clients</p>
          </div>
          <span className="text-xs bg-amber-500/10 text-amber-400 font-mono px-3 py-1 rounded-xl border border-amber-500/20">
            8 Production Use Cases Ready
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Navigation List */}
          <div className="space-y-2 lg:col-span-1">
            {USE_CASES.map((uc) => {
              const isSelected = activeTab.id === uc.id;
              return (
                <button
                  key={uc.id}
                  onClick={() => setActiveTab(uc)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between group ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg shadow-amber-500/20'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`p-2 rounded-xl text-xs font-mono font-black ${
                      isSelected ? 'bg-slate-950 text-amber-400' : 'bg-slate-900 text-slate-400'
                    }`}>
                      {uc.id}
                    </span>
                    <div>
                      <div className="text-xs font-bold line-clamp-1">{uc.title}</div>
                      <div className={`text-[10px] ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>
                        {uc.category}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-slate-950 translate-x-1' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Selected Use Case Detail Canvas */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
            <div className="relative z-10 space-y-6 flex flex-col justify-between h-full">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                    {activeTab.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-black text-amber-400">{activeTab.id}</span>
                    <h3 className="text-xl font-black text-white">{activeTab.title}</h3>
                  </div>
                </div>
                <span className="text-xs bg-slate-900 text-slate-300 font-bold px-3 py-1 rounded-xl border border-slate-800">
                  {activeTab.category}
                </span>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operational Description</h4>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
                  {activeTab.description}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-bold text-white">Target Validation Outcome</span>
              </div>
              <span className="text-xs font-mono font-black text-amber-400">
                {activeTab.metrics}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
