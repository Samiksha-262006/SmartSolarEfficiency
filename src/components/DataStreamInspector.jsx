import React, { useState } from 'react';
import { Cpu, Database, Check, Copy, Terminal, ShieldAlert, Sparkles, Activity, Radio, Layers } from 'lucide-react';

export default function DataStreamInspector({ rawData, processedData, metrics }) {
  const [activeTab, setActiveTab] = useState('raw'); // 'raw' | 'ds'
  const [copied, setCopied] = useState(false);

  const rawJson = rawData || {
    panel_voltage: metrics?.panel_voltage || 23.9,
    panel_current: metrics?.panel_current || 3.85,
    irradiance: metrics?.irradiance_wm2 || 850,
    device_status: metrics?.device_status || "ONLINE",
    comm_status: metrics?.comm_status || "CONNECTED",
    system_uptime: metrics?.system_uptime || "14d 08h 32m",
    wifi_rssi: metrics?.wifi_rssi || -43,
    panel_temperature: metrics?.panel_temperature || 42.5,
    site_id: metrics?.site_id || "SURYA-P2-IND-001"
  };

  const processedJson = processedData || {
    actual_power_w: metrics?.actual_power_w || 850,
    expected_power_w: metrics?.expected_power_w || 980,
    power_loss_w: metrics?.power_loss_w || 130,
    performance_ratio_pr: metrics?.performance_ratio_pr || 86.7,
    soiling_index_percent: metrics?.soiling_index_percent || 12.4,
    health_score: metrics?.health_score || 91,
    fault_type: metrics?.fault_type || "Healthy",
    alert_level: metrics?.alert_level || "NORMAL",
    fault_detected: metrics?.fault_detected || false,
    maintenance_required: metrics?.maintenance_required || false
  };

  const handleCopyJson = () => {
    const dataToCopy = activeTab === 'raw' ? rawJson : processedJson;
    navigator.clipboard.writeText(JSON.stringify(dataToCopy, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
      
      {/* Header & Tab Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <Terminal className="w-5 h-5 stroke-[2.5]" />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">Data Stream Inspector & Telemetry Payload</h2>
          </div>
          <p className="text-slate-400 text-xs mt-1">
            Compare Raw Field Ingestion vs Data Science (DS) Model Diagnostic Outputs
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center space-x-2">
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('raw')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg transition ${
                activeTab === 'raw'
                  ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Tab A: Raw IoT Ingestion</span>
            </button>

            <button
              onClick={() => setActiveTab('ds')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg transition ${
                activeTab === 'ds'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tab B: DS Insights Engine</span>
            </button>
          </div>

          <button
            onClick={handleCopyJson}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition"
            title="Copy JSON Payload"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* Tab A Content: Raw IoT Data Feed */}
      {activeTab === 'raw' && (
        <div className="space-y-6">
          
          {/* Key Ingestion Metric Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Panel Voltage</span>
              <div className="text-xl font-bold text-sky-400 mt-1">{metrics?.panel_voltage} V</div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Panel Current</span>
              <div className="text-xl font-bold text-emerald-400 mt-1">{metrics?.panel_current} A</div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Irradiance</span>
              <div className="text-xl font-bold text-amber-400 mt-1">{metrics?.irradiance_wm2} W/m²</div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Wi-Fi RSSI</span>
              <div className="text-xl font-bold text-purple-400 mt-1">{metrics?.wifi_rssi} dBm</div>
            </div>
          </div>

          {/* Code JSON Block */}
          <div className="relative bg-slate-950 rounded-2xl p-4 border border-slate-800 font-mono text-xs overflow-x-auto text-sky-300 max-h-64 shadow-inner">
            <div className="text-[10px] font-mono text-slate-500 uppercase mb-2 border-b border-slate-800 pb-1 flex justify-between">
              <span>Firebase RTDB Node: /projects/solar_monitoring/current_status</span>
              <span>1.0 Hz Live Stream</span>
            </div>
            <pre className="leading-relaxed">{JSON.stringify(rawJson, null, 2)}</pre>
          </div>

        </div>
      )}

      {/* Tab B Content: DS Processed Insights */}
      {activeTab === 'ds' && (
        <div className="space-y-6">
          
          {/* Key Model Flags Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Fault Detected</span>
              <div className={`text-lg font-bold mt-1 ${metrics?.fault_detected ? 'text-rose-400' : 'text-emerald-400'}`}>
                {metrics?.fault_detected ? 'TRUE' : 'FALSE'}
              </div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Fault Type</span>
              <div className="text-sm font-bold text-amber-400 mt-1 truncate">{metrics?.fault_type}</div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Maintenance Required</span>
              <div className={`text-lg font-bold mt-1 ${metrics?.maintenance_required ? 'text-amber-400' : 'text-slate-400'}`}>
                {metrics?.maintenance_required ? 'REQUIRED' : 'NONE'}
              </div>
            </div>

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Health Score</span>
              <div className="text-xl font-bold text-emerald-400 mt-1">{metrics?.health_score}/100</div>
            </div>
          </div>

          {/* Code JSON Block */}
          <div className="relative bg-slate-950 rounded-2xl p-4 border border-slate-800 font-mono text-xs overflow-x-auto text-amber-300 max-h-64 shadow-inner">
            <div className="text-[10px] font-mono text-slate-500 uppercase mb-2 border-b border-slate-800 pb-1 flex justify-between">
              <span>Firebase Firestore Collection: /p2_solar/</span>
              <span>Model Inference Latency: 12ms</span>
            </div>
            <pre className="leading-relaxed">{JSON.stringify(processedJson, null, 2)}</pre>
          </div>

        </div>
      )}

    </div>
  );
}
