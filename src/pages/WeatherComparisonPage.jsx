import React, { useState, useEffect } from 'react';
import { Sun, Cloud, Zap, Activity, Thermometer, RefreshCw, MapPin, Sliders, AlertTriangle, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useSolarData } from '../hooks/useSolarData';

const SOLAR_FARMS = [
  { name: "Bhadla Solar Park (Rajasthan)", lat: 27.53, lon: 71.91, panels: 10, area: 16.5, efficiency: 0.20 },
  { name: "Khavda Renewable Park (Gujarat)", lat: 23.85, lon: 69.75, panels: 10, area: 16.5, efficiency: 0.20 },
  { name: "Pavagada Solar Park (Karnataka)", lat: 14.10, lon: 77.27, panels: 10, area: 16.5, efficiency: 0.20 },
  { name: "Kurnool Solar Park (AP)", lat: 15.68, lon: 78.20, panels: 10, area: 16.5, efficiency: 0.20 },
  { name: "Delhi NCR Field Hub", lat: 28.61, lon: 77.20, panels: 10, area: 16.5, efficiency: 0.20 }
];

export default function WeatherComparisonPage() {
  const { metrics } = useSolarData();

  // Location state
  const [selectedFarm, setSelectedFarm] = useState(SOLAR_FARMS[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // IoT Hardware Team Inputs (Voltage & Current)
  const [useCustomIoT, setUseCustomIoT] = useState(false);
  const [customVoltage, setCustomVoltage] = useState(230.5);
  const [customCurrent, setCustomCurrent] = useState(4.85);

  // Derived IoT values
  const iotVoltage = useCustomIoT ? customVoltage : (metrics?.panel_voltage ?? 230.5);
  const iotCurrent = useCustomIoT ? customCurrent : (metrics?.panel_current ?? 4.85);
  const iotPowerW = iotVoltage * iotCurrent;

  // Fetch Live Weather API
  const fetchWeather = async (farm) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${farm.lat}&longitude=${farm.lon}&current=temperature_2m,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m,direct_normal_irradiance&daily=sunshine_duration&timezone=auto`
      );
      if (!res.ok) throw new Error("Weather API request failed");
      const data = await res.json();
      setWeatherData(data);
    } catch (err) {
      console.warn("Weather API fallback notice:", err.message);
      setWeatherData({
        current: {
          temperature_2m: 34.5,
          relative_humidity_2m: 36,
          cloud_cover: 15,
          wind_speed_10m: 12.8,
          direct_normal_irradiance: 850,
          weather_code: 0
        }
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedFarm);
  }, [selectedFarm]);

  // Meteorological calculations
  const temp = weatherData?.current?.temperature_2m ?? 34.5;
  const irradiance = weatherData?.current?.direct_normal_irradiance ?? 850;
  const cloudCover = weatherData?.current?.cloud_cover ?? 15;

  // Theoretical Expected Solar Power based on Weather API
  // Formula: P_exp = Irradiance * Area * Efficiency * (1 - 0.004 * (Temp - 25))
  const area = selectedFarm.area; // 16.5 sq.m string
  const efficiency = selectedFarm.efficiency; // 20% panel efficiency
  const tempDerating = 1 - 0.004 * Math.max(0, temp - 25);
  const theoreticalPowerW = Math.max(50, irradiance * area * efficiency * tempDerating);

  // Performance Ratio calculation
  const calculatedPR = Math.min(100, Math.max(0, (iotPowerW / theoreticalPowerW) * 100));

  // Diagnosis logic
  let statusBadge = { label: "Optimal Health", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30", icon: <CheckCircle className="w-5 h-5 text-emerald-400" /> };
  let diagnosisText = "IoT measured electrical output aligns with local satellite irradiance benchmark.";

  if (cloudCover > 40) {
    statusBadge = { label: "Cloud Shading Active", color: "text-sky-400 bg-sky-500/10 border-sky-500/30", icon: <Cloud className="w-5 h-5 text-sky-400" /> };
    diagnosisText = `High cloud cover (${cloudCover}%) detected by Weather API. Power drop is driven by ambient weather conditions rather than hardware failure.`;
  } else if (calculatedPR < 65) {
    if (iotCurrent < 1.0) {
      statusBadge = { label: "Inverter / String Fault", color: "text-rose-400 bg-rose-500/10 border-rose-500/30", icon: <AlertTriangle className="w-5 h-5 text-rose-400" /> };
      diagnosisText = "Voltage present but current dropped near zero under high solar flux. Flagged as Inverter / Panel String Fault.";
    } else {
      statusBadge = { label: "Severe Soiling Detected", color: "text-amber-400 bg-amber-500/10 border-amber-500/30", icon: <AlertTriangle className="w-5 h-5 text-amber-400" /> };
      diagnosisText = `High weather irradiance (${irradiance} W/m²) but low Performance Ratio (${calculatedPR.toFixed(1)}%). Dust/soiling accumulation requires cleaning.`;
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <span className="p-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Sun className="w-7 h-7 stroke-[2.5]" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">IoT Hardware vs Weather API Benchmark</h1>
              <p className="text-slate-400 text-xs mt-0.5">
                Side-by-side comparative analysis of IoT voltage & current against live satellite irradiance
              </p>
            </div>
          </div>
        </div>

        {/* Site Picker & Refresh */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-slate-900 px-3.5 py-2 rounded-2xl border border-slate-800">
            <MapPin className="w-4 h-4 text-amber-400" />
            <select
              value={selectedFarm.name}
              onChange={(e) => {
                const farm = SOLAR_FARMS.find(f => f.name === e.target.value);
                if (farm) setSelectedFarm(farm);
              }}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none"
            >
              {SOLAR_FARMS.map(f => <option key={f.name} value={f.name} className="bg-slate-950">{f.name}</option>)}
            </select>
          </div>

          <button
            onClick={() => fetchWeather(selectedFarm)}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-2xl border border-slate-800 transition"
            title="Reload Weather Stream"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : 'text-slate-400'}`} />
          </button>
        </div>
      </div>

      {/* Main Comparative Diagnostics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Card 1: IoT Hardware Telemetry (Voltage & Current) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">IoT Hardware Sensors Feed</h2>
              </div>
              <button
                onClick={() => setUseCustomIoT(!useCustomIoT)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition flex items-center space-x-1.5 ${
                  useCustomIoT 
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{useCustomIoT ? "Client Simulation Mode Active" : "Enable Demo Sliders"}</span>
              </button>
            </div>

            <p className="text-slate-400 text-xs mb-6">
              Real-time electrical current and line voltage measured directly by the IoT hardware team at solar array junction box.
            </p>

            {/* Metrics Display */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Measured Voltage (V)</span>
                <div className="text-2xl font-black text-amber-400">{iotVoltage.toFixed(1)} V</div>
                <span className="text-[10px] text-slate-400">IoT Voltage Sensor</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Load Current (I)</span>
                <div className="text-2xl font-black text-sky-400">{iotCurrent.toFixed(2)} A</div>
                <span className="text-[10px] text-slate-400">IoT Hall-Effect Sensor</span>
              </div>
            </div>

            {/* Calculated Power */}
            <div className="mt-4 bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-4 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold uppercase text-amber-400">Calculated IoT Electrical Power</span>
                <div className="text-xl font-black text-white">{iotPowerW.toFixed(0)} Watts</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono">Formula: V × I</span>
                <div className="text-xs text-amber-300 font-bold">{iotVoltage.toFixed(1)}V × {iotCurrent.toFixed(2)}A</div>
              </div>
            </div>
          </div>

          {/* Interactive Simulation Sliders for Client Demos */}
          {useCustomIoT && (
            <div className="bg-slate-950 p-5 rounded-2xl border border-amber-500/30 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" /> Hardware Simulation Controls
                </span>
                <span className="text-[10px] text-slate-400">Adjust V & I to test Weather comparator</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 font-medium mb-1">
                    <span>Line Voltage (V):</span>
                    <strong className="text-amber-400">{customVoltage.toFixed(1)} V</strong>
                  </div>
                  <input
                    type="range"
                    min="180"
                    max="260"
                    step="0.5"
                    value={customVoltage}
                    onChange={(e) => setCustomVoltage(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 font-medium mb-1">
                    <span>Load Current (I):</span>
                    <strong className="text-sky-400">{customCurrent.toFixed(2)} A</strong>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="8.0"
                    step="0.1"
                    value={customCurrent}
                    onChange={(e) => setCustomCurrent(parseFloat(e.target.value))}
                    className="w-full accent-sky-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Card 2: Live Weather API Satellite Stream */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sun className="w-5 h-5 text-sky-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">Open-Meteo Weather API Satellite Feed</h2>
            </div>

            <p className="text-slate-400 text-xs mb-6">
              Live ambient weather parameters fetched directly from Open-Meteo satellite API for local solar park coordinates.
            </p>

            {/* Weather Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Solar Irradiance (G)</span>
                <div className="text-2xl font-black text-amber-300">{irradiance} W/m²</div>
                <span className="text-[10px] text-slate-400">Direct Normal Flux</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Ambient Temperature</span>
                <div className="text-2xl font-black text-rose-300">{temp} °C</div>
                <span className="text-[10px] text-slate-400">Thermal Derating Coefficient</span>
              </div>
            </div>

            {/* Calculated Theoretical Output */}
            <div className="mt-4 bg-gradient-to-r from-sky-500/10 to-sky-500/5 border border-sky-500/20 p-4 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold uppercase text-sky-400">Expected Theoretical Output (Weather)</span>
                <div className="text-xl font-black text-white">{theoreticalPowerW.toFixed(0)} Watts</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono">Formula: G × Area × η</span>
                <div className="text-xs text-sky-300 font-bold">Cloud Cover: {cloudCover}%</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-2 text-slate-300">
            <div className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">Target Array Area:</span>
              <strong className="text-white font-mono">{selectedFarm.area} m²</strong>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">Panel Efficiency Standard:</span>
              <strong className="text-white font-mono">{(selectedFarm.efficiency * 100).toFixed(0)}% (Monocrystalline)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Thermal Standard (STC):</span>
              <strong className="text-amber-400 font-mono">25°C Benchmark</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Comparison Diagnostics & Performance Ratio Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Performance Ratio & Diagnostic Classifier</h2>
            <p className="text-slate-400 text-xs mt-1">
              Automated cross-check comparing actual hardware power against weather expectations
            </p>
          </div>

          <div className={`px-4 py-2 rounded-2xl border flex items-center space-x-2 text-xs font-extrabold ${statusBadge.color}`}>
            {statusBadge.icon}
            <span>{statusBadge.label}</span>
          </div>
        </div>

        {/* Comparison Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-1 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
            <div className="relative z-10 space-y-1">
              <span className="text-xs text-slate-300 font-bold uppercase drop-shadow-md">IoT Measured Electrical Output</span>
              <div className="text-3xl font-black text-amber-400 drop-shadow-lg">{iotPowerW.toFixed(0)} W</div>
              <span className="text-[11px] text-slate-300 drop-shadow-md">From V ({iotVoltage.toFixed(1)}V) × I ({iotCurrent.toFixed(2)}A)</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Performance Ratio (PR)</div>
            <div className="text-4xl font-black text-white tracking-tight">
              <span className={calculatedPR >= 80 ? 'text-emerald-400' : calculatedPR >= 65 ? 'text-amber-400' : 'text-rose-400'}>
                {calculatedPR.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  calculatedPR >= 80 ? 'bg-emerald-400' : calculatedPR >= 65 ? 'bg-amber-400' : 'bg-rose-500'
                }`}
                style={{ width: `${calculatedPR}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-1 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
            <div className="relative z-10 space-y-1">
              <span className="text-xs text-slate-300 font-bold uppercase drop-shadow-md">Theoretical Weather Benchmark</span>
              <div className="text-3xl font-black text-sky-400 drop-shadow-lg">{theoreticalPowerW.toFixed(0)} W</div>
              <span className="text-[11px] text-slate-300 drop-shadow-md">From Open-Meteo Satellite Feed ({irradiance} W/m²)</span>
            </div>
          </div>

        </div>

        {/* Automated Diagnostic Conclusion */}
        <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex items-start space-x-3">
          <ShieldCheck className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Automated Diagnostic Conclusion</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {diagnosisText}
            </p>
          </div>
        </div>

        </div>
      </div>

    </div>
  );
}
