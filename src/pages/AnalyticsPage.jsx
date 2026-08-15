import React from 'react';
import { useSolarData } from '../hooks/useSolarData';
import MetricCardsGrid from '../components/MetricCardsGrid';
import SolarChartsSection from '../components/SolarChartsSection';
import WeatherWidget from '../components/WeatherWidget';
import DataStreamInspector from '../components/DataStreamInspector';
import { BarChart2 } from 'lucide-react';

export default function AnalyticsPage() {
  const { rawData, processedData, history, metrics } = useSolarData();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#020617',
      color: '#f1f5f9',
      padding: '1.5rem 2rem',
      fontFamily: "'Outfit', 'Inter', sans-serif",
      maxWidth: '1280px',
      margin: '0 auto',
    }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingBottom: '1.5rem',
        marginBottom: '1.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
            <span style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '12px', padding: '6px', display: 'flex' }}>
              <BarChart2 style={{ width: '22px', height: '22px', color: '#f59e0b' }} />
            </span>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.5px' }}>
              Advanced Telemetry Analytics
            </h1>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#64748b' }}>
            Comprehensive domain metrics, power curves, pie/bar charts and raw stream inspector
          </p>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(15,23,42,0.8)',
          padding: '0.6rem 1rem',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.06)',
          fontSize: '0.75rem',
        }}>
          <span style={{ color: '#64748b' }}>Target Site:</span>
          <strong style={{ color: '#f59e0b', fontFamily: 'monospace' }}>{metrics?.site_id || "SURYA-P2-IND-001"}</strong>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ marginBottom: '1.5rem' }}>
        <MetricCardsGrid metrics={metrics} />
      </div>

      {/* All Charts: Line, Bar, Pie, Radial, Area, Stacked Bar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <SolarChartsSection history={history} metrics={metrics} />
      </div>

      {/* Weather Widget */}
      <div style={{ marginBottom: '1.5rem' }}>
        <WeatherWidget />
      </div>

      {/* Raw Data Stream Inspector */}
      <DataStreamInspector rawData={rawData} processedData={processedData} metrics={metrics} />

    </div>
  );
}
