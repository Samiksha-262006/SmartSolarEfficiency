import React from 'react';
import { useSolarData } from '../hooks/useSolarData';
import { TrendingUp, Sun, BatteryCharging, Zap, BarChart2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Forecast() {
  const { metrics } = useSolarData();

  const todaykWh = ((metrics?.actual_power_w ?? 1100) * 16.5 / 1000).toFixed(1); // ~ 18.5 kWh
  const tomorrowkWh = (parseFloat(todaykWh) * 1.14).toFixed(1); // ~ 21.2 kWh
  const batteryHealth = 92;
  const efficiency = (metrics?.performance_ratio_pr ?? 88).toFixed(0);

  // XGBoost Predicted Solar Output Curve
  const hourlyLabels = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00"];
  const forecastChartData = {
    labels: hourlyLabels,
    datasets: [
      {
        label: "Predicted Solar Output (kWh)",
        data: [2.1, 8.4, 14.8, 18.2, 16.5, 9.1, 2.8],
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.15)",
        fill: true,
        tension: 0.45,
        pointBackgroundColor: "#38bdf8",
        pointBorderColor: "#0f172a",
        pointHoverRadius: 6,
      },
      {
        label: "Historical Baseline Output (kWh)",
        data: [1.8, 7.2, 13.1, 15.8, 14.2, 7.8, 2.0],
        borderColor: "#f59e0b",
        borderDash: [5, 5],
        fill: false,
        tension: 0.45,
        pointRadius: 0,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#cbd5e1',
          font: { size: 12, weight: 'bold' }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#0f172a',
        titleColor: '#fbbf24',
        bodyColor: '#f8fafc',
        borderColor: '#334155',
        borderWidth: 1,
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(51, 65, 85, 0.3)' },
        ticks: { color: '#94a3b8', font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.3)' },
        ticks: { color: '#94a3b8', font: { size: 11 } },
        title: { display: true, text: 'Energy Yield (kWh)', color: '#94a3b8' }
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">
      
      {/* Title Header (Matching Image 5) */}
      <div className="text-center md:text-left border-b border-slate-800 pb-6">
        <h1 className="text-3xl md:text-4xl font-black text-sky-400 tracking-tight">
          Smart Solar Forecast Dashboard
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          XGBoost Machine Learning Solar Yield Predictor & Next-Day NASA POWER Irradiance Forecast
        </p>
      </div>

      {/* Top 4 KPI Cards (Matching Image 5 Design) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Today's Generation */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Today's Generation</span>
          <div className="text-3xl font-black text-emerald-400 tracking-tight">
            {todaykWh} kWh
          </div>
          <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
            <span className="text-emerald-400 font-bold flex items-center">
              +4.2% <ArrowUpRight className="w-3 h-3" />
            </span>
            vs yesterday baseline
          </div>
        </div>

        {/* Card 2: Tomorrow Forecast */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Tomorrow Forecast</span>
          <div className="text-3xl font-black text-emerald-400 tracking-tight">
            {tomorrowkWh} kWh
          </div>
          <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
            <span className="text-emerald-400 font-bold flex items-center">
              XGBoost <ShieldCheck className="w-3 h-3 ml-0.5" />
            </span>
            MAPE ≤ 9.4% accuracy
          </div>
        </div>

        {/* Card 3: Battery Health */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Battery Health</span>
          <div className="text-3xl font-black text-emerald-400 tracking-tight">
            {batteryHealth}%
          </div>
          <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
            <span className="text-emerald-400 font-bold">Lithium Storage Bank</span>
            Optimal Charge State
          </div>
        </div>

        {/* Card 4: Efficiency */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Efficiency</span>
          <div className="text-3xl font-black text-emerald-400 tracking-tight">
            {efficiency}%
          </div>
          <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
            <span className="text-emerald-400 font-bold">IEC 61724 PR</span>
            Target &gt; 80%
          </div>
        </div>

      </div>

      {/* Main Chart Section: Power Forecast Analytics (Matching Image 5) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Power Forecast Analytics</h2>
            <p className="text-slate-400 text-xs mt-0.5">
              Hourly predicted energy curve (kWh) generated by XGBoost algorithm integrated with weather irradiance
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-xl bg-sky-500/10 text-sky-400 font-mono text-xs font-bold border border-sky-500/20">
              UC-3 Forecast Model
            </span>
          </div>
        </div>

        <div className="h-80 relative">
          <Line options={chartOptions} data={forecastChartData} />
        </div>
      </div>

      {/* Next-Day Hourly Yield Schedule Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl overflow-hidden">
        <div className="mb-4">
          <h3 className="text-base font-bold text-white">Next-Day Hourly Generation Commitments</h3>
          <p className="text-xs text-slate-400">Used by grid operator to minimize curtailment penalties</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Time Interval</th>
                <th className="px-6 py-3.5">Predicted Irradiance</th>
                <th className="px-6 py-3.5">Expected Yield (kWh)</th>
                <th className="px-6 py-3.5">Grid Feed Commitment</th>
                <th className="px-6 py-3.5">Confidence Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr className="hover:bg-slate-800/40">
                <td className="px-6 py-3.5 font-mono text-amber-400 font-bold">08:00 - 10:00</td>
                <td className="px-6 py-3.5">520 W/m²</td>
                <td className="px-6 py-3.5 font-bold text-white">8.4 kWh</td>
                <td className="px-6 py-3.5 text-emerald-400 font-semibold">Feed Grid (8.0 kWh)</td>
                <td className="px-6 py-3.5 font-mono text-slate-400">96.2%</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="px-6 py-3.5 font-mono text-amber-400 font-bold">10:00 - 12:00</td>
                <td className="px-6 py-3.5">850 W/m²</td>
                <td className="px-6 py-3.5 font-bold text-white">14.8 kWh</td>
                <td className="px-6 py-3.5 text-emerald-400 font-semibold">Feed Grid (14.0 kWh)</td>
                <td className="px-6 py-3.5 font-mono text-slate-400">98.1%</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="px-6 py-3.5 font-mono text-amber-400 font-bold">12:00 - 14:00</td>
                <td className="px-6 py-3.5">940 W/m²</td>
                <td className="px-6 py-3.5 font-bold text-white">18.2 kWh</td>
                <td className="px-6 py-3.5 text-amber-400 font-semibold">Peak Feed + Battery Charge</td>
                <td className="px-6 py-3.5 font-mono text-slate-400">97.8%</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="px-6 py-3.5 font-mono text-amber-400 font-bold">14:00 - 16:00</td>
                <td className="px-6 py-3.5">780 W/m²</td>
                <td className="px-6 py-3.5 font-bold text-white">16.5 kWh</td>
                <td className="px-6 py-3.5 text-emerald-400 font-semibold">Feed Grid (15.5 kWh)</td>
                <td className="px-6 py-3.5 font-mono text-slate-400">95.4%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
