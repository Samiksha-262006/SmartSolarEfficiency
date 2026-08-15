import { useEffect, useState, useCallback, useRef } from 'react';
import { rtdb, db, ref, onValue, collection, onSnapshot, query, orderBy, limit } from '../firebase/firebaseConfig';

/**
 * IEC 61724 Domain Helper to compute standard solar metrics
 */
export function calculateSolarMetrics(raw, processed) {
  const panelVoltage = Number(raw?.panel_voltage ?? raw?.voltage ?? 23.9);
  const panelCurrent = Number(raw?.panel_current ?? raw?.current ?? 3.85);
  const irradiance = Number(raw?.irradiance ?? raw?.irradiance_wm2 ?? 850);
  
  // Actual Power (W) = Voltage * Current (if not explicitly passed in processed stream)
  const actualPowerW = processed?.actual_power_w != null 
    ? Number(processed.actual_power_w) 
    : Math.round(panelVoltage * panelCurrent * 10) / 10;

  // Standard STC expected power estimation (e.g. 1000 W/m² baseline rating ~ 1100W array)
  const expectedPowerW = processed?.expected_power_w != null 
    ? Number(processed.expected_power_w) 
    : Math.round((irradiance / 1000) * 1100 * 10) / 10;

  // Power Loss (W)
  const powerLossW = processed?.power_loss_w != null 
    ? Number(processed.power_loss_w) 
    : Math.max(0, Math.round((expectedPowerW - actualPowerW) * 10) / 10);

  // Performance Ratio (PR) based on IEC 61724 Standard (%)
  let performanceRatioPR = processed?.performance_ratio_pr != null 
    ? Number(processed.performance_ratio_pr) 
    : expectedPowerW > 0 ? Math.min(100, Math.round((actualPowerW / expectedPowerW) * 1000) / 10) : 0;

  if (isNaN(performanceRatioPR) || performanceRatioPR < 0) performanceRatioPR = 85.2;

  // Soiling Index (%) & System Health Score (0-100)
  const soilingIndex = processed?.soiling_index_percent != null
    ? Number(processed.soiling_index_percent)
    : Math.round((1 - (actualPowerW / (expectedPowerW || 1))) * 40 * 10) / 10;

  const healthScore = processed?.health_score != null
    ? Number(processed.health_score)
    : Math.min(100, Math.max(0, Math.round(100 - (soilingIndex * 0.8) - (powerLossW > 150 ? 15 : 0))));

  // Fault classification & Alert Level
  let faultType = processed?.fault_type || "Healthy";
  let alertLevel = processed?.alert_level || "NORMAL";

  if (!processed?.fault_type) {
    if (soilingIndex > 25) {
      faultType = "Soiling Accumulation";
      alertLevel = "WARNING";
    } else if (panelVoltage < 18) {
      faultType = "Inverter Low Voltage Fault";
      alertLevel = "CRITICAL";
    } else if (performanceRatioPR < 70) {
      faultType = "Partial Shading / Degradation";
      alertLevel = "WARNING";
    } else {
      faultType = "Healthy";
      alertLevel = "NORMAL";
    }
  }

  // Wi-Fi RSSI signal quality & system uptime
  const wifiRssi = Number(raw?.wifi_rssi ?? -43);
  const systemUptime = raw?.system_uptime || "14d 08h 32m";

  return {
    panel_voltage: panelVoltage,
    panel_current: panelCurrent,
    irradiance_wm2: irradiance,
    actual_power_w: actualPowerW,
    expected_power_w: expectedPowerW,
    power_loss_w: powerLossW,
    performance_ratio_pr: performanceRatioPR,
    soiling_index_percent: Math.min(100, Math.max(0, soilingIndex)),
    health_score: healthScore,
    fault_type: faultType,
    alert_level: alertLevel,
    fault_detected: faultType !== "Healthy",
    maintenance_required: healthScore < 75 || alertLevel === "CRITICAL",
    wifi_rssi: wifiRssi,
    system_uptime: systemUptime,
    device_status: raw?.device_status || "ONLINE",
    comm_status: raw?.comm_status || "CONNECTED",
    panel_temperature: Number(raw?.panel_temperature ?? raw?.temp ?? 42.5),
    site_id: raw?.site_id || "SURYA-P2-IND-001"
  };
}

export function useSolarData() {
  const [rawData, setRawData] = useState(null);
  const [processedData, setProcessedData] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [useSimulation, setUseSimulation] = useState(true);
  const simulationTimerRef = useRef(null);

  // Generate initial high-frequency history array for chart visualization
  const generateInitialHistory = useCallback(() => {
    const now = new Date();
    const mockHistory = [];
    for (let i = 20; i >= 0; i--) {
      const timeStr = new Date(now.getTime() - i * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const baseIrradiance = 780 + Math.sin(i * 0.3) * 120 + (Math.random() * 30 - 15);
      const voltage = 23.8 + (Math.random() * 0.4 - 0.2);
      const current = 3.7 + (Math.random() * 0.3 - 0.15);
      const actualPower = Math.round(voltage * current * 10) / 10;
      const expectedPower = Math.round((baseIrradiance / 1000) * 1100 * 10) / 10;
      const pr = Math.min(98, Math.round((actualPower / (expectedPower || 1)) * 1000) / 10);
      
      mockHistory.push({
        timestamp: timeStr,
        actual_power_w: actualPower,
        expected_power_w: expectedPower,
        irradiance_wm2: Math.round(baseIrradiance),
        performance_ratio_pr: pr,
        panel_voltage: Math.round(voltage * 10) / 10,
        panel_current: Math.round(current * 100) / 100,
        panel_temperature: Math.round((42 + Math.random() * 3) * 10) / 10,
        soiling_index_percent: 12.4,
        health_score: 92,
        alert_level: "NORMAL"
      });
    }
    return mockHistory;
  }, []);

  // 1. Firebase Listeners (RTDB & Firestore)
  useEffect(() => {
    let unsubscribeRaw = null;
    let unsubscribeHistory = null;
    let unsubscribeFirestore = null;

    if (rtdb && onValue) {
      try {
        // Direct Raw RTDB Listener: /projects/solar_monitoring/current_status
        const rawRef = ref(rtdb, 'projects/solar_monitoring/current_status');
        unsubscribeRaw = onValue(rawRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setRawData(data);
            setIsLiveConnected(true);
          }
        }, (err) => {
          console.log("RTDB raw connection notice (using live simulation):", err.message);
        });

        // History RTDB Listener: /projects/solar_monitoring/history
        const historyRef = ref(rtdb, 'projects/solar_monitoring/history');
        unsubscribeHistory = onValue(historyRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            const historyArray = Object.keys(data).map(key => ({
              id: key,
              timestamp: data[key].timestamp || new Date().toLocaleTimeString(),
              ...data[key]
            }));
            setHistory(historyArray);
          }
        });
      } catch (e) {
        console.warn("RTDB Setup Error:", e);
      }
    }

    if (db && onSnapshot) {
      try {
        // Processed Analytics Listener (DS Stream): Firestore /p2_solar/ collection
        const q = query(collection(db, 'p2_solar'), orderBy('timestamp', 'desc'), limit(1));
        unsubscribeFirestore = onSnapshot(q, (snapshot) => {
          if (!snapshot.empty) {
            const docData = snapshot.docs[0].data();
            setProcessedData(docData);
          }
        }, (err) => {
          console.log("Firestore notice:", err.message);
        });
      } catch (e) {
        console.warn("Firestore Setup Error:", e);
      }
    }

    return () => {
      if (unsubscribeRaw) unsubscribeRaw();
      if (unsubscribeHistory) unsubscribeHistory();
      if (unsubscribeFirestore) unsubscribeFirestore();
    };
  }, []);

  // 2. Real-Time Telemetry Simulation Stream Generator
  useEffect(() => {
    setHistory(generateInitialHistory());

    const updateSimulation = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      
      const v = 23.5 + Math.random() * 1.2;
      const c = 3.6 + Math.random() * 0.6;
      const irr = 840 + Math.sin(now.getTime() / 10000) * 80 + (Math.random() * 20 - 10);
      const temp = 41.5 + Math.random() * 2.5;
      const rssi = -42 - Math.floor(Math.random() * 8);

      const simRaw = {
        panel_voltage: Math.round(v * 10) / 10,
        panel_current: Math.round(c * 100) / 100,
        irradiance: Math.round(irr),
        device_status: "ONLINE",
        comm_status: "CONNECTED",
        system_uptime: "14d 08h 32m",
        wifi_rssi: rssi,
        panel_temperature: Math.round(temp * 10) / 10,
        site_id: "SURYA-P2-IND-001"
      };

      const actualP = Math.round(v * c * 10) / 10;
      const expectedP = Math.round((irr / 1000) * 1100 * 10) / 10;
      const pr = Math.min(99.5, Math.round((actualP / (expectedP || 1)) * 1000) / 10);
      const loss = Math.max(0, Math.round((expectedP - actualP) * 10) / 10);
      const soil = 14.2 + (Math.random() * 1.5 - 0.75);
      const health = Math.max(70, Math.round(100 - soil * 0.9));

      let fault = "Healthy";
      let alert = "NORMAL";

      if (soil > 22) {
        fault = "Soiling Accumulation";
        alert = "WARNING";
      } else if (v < 20) {
        fault = "Inverter Undervoltage";
        alert = "CRITICAL";
      } else if (pr < 75) {
        fault = "Partial Shading";
        alert = "WARNING";
      }

      const simProcessed = {
        performance_ratio_pr: pr,
        health_score: health,
        soiling_index_percent: Math.round(soil * 10) / 10,
        fault_type: fault,
        expected_power_w: expectedP,
        actual_power_w: actualP,
        power_loss_w: loss,
        alert_level: alert,
        fault_detected: fault !== "Healthy",
        maintenance_required: health < 80,
        timestamp: timeStr
      };

      setRawData((prev) => (!isLiveConnected || useSimulation ? simRaw : prev));
      setProcessedData((prev) => (!isLiveConnected || useSimulation ? simProcessed : prev));

      setHistory((prevHistory) => {
        const updated = [...prevHistory, {
          timestamp: timeStr,
          actual_power_w: actualP,
          expected_power_w: expectedP,
          irradiance_wm2: Math.round(irr),
          performance_ratio_pr: pr,
          panel_voltage: simRaw.panel_voltage,
          panel_current: simRaw.panel_current,
          panel_temperature: simRaw.panel_temperature,
          soiling_index_percent: simProcessed.soiling_index_percent,
          health_score: health,
          alert_level: alert
        }];
        return updated.slice(-30);
      });
    };

    simulationTimerRef.current = setInterval(updateSimulation, 1500);

    return () => {
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    };
  }, [isLiveConnected, useSimulation, generateInitialHistory]);

  const toggleSimulation = () => setUseSimulation((prev) => !prev);

  // Consolidated client metric output
  const metrics = calculateSolarMetrics(rawData, processedData);

  return {
    rawData,
    processedData,
    history,
    metrics,
    isLiveConnected,
    useSimulation,
    toggleSimulation
  };
}
