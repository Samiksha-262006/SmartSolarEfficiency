import './App.css';
import './index.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import LiveMonitoring from './pages/LiveMonitoring';
import AnalyticsPage from './pages/AnalyticsPage';
import AlertsPage from './pages/AlertsPage';
import WeatherComparisonPage from './pages/WeatherComparisonPage';
import DetailsPage from './pages/DetailsPage';
import Login from './pages/Login';
import Register from './pages/Register';
import TechnicianPanel from './pages/TechnicianPanel';
import ProtectedRoute from './pages/ProtectedRoute';

const appStyles = {
  minHeight: '100vh',
  background: '#020617',
  color: '#f1f5f9',
  fontFamily: "'Outfit', 'Inter', sans-serif",
  display: 'flex',
  flexDirection: 'column',
};

function TechRouteGuard({ children }) {
  const { isTechOrAdmin } = useAuth();
  return isTechOrAdmin ? children : <Navigate to="/dashboard" replace />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={appStyles}>
          <Navbar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics" 
                element={
                  <ProtectedRoute>
                    <AnalyticsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/weather-comparison" 
                element={
                  <ProtectedRoute>
                    <WeatherComparisonPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/live-monitoring" 
                element={
                  <ProtectedRoute>
                    <LiveMonitoring />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/alerts" 
                element={
                  <ProtectedRoute>
                    <AlertsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/details" 
                element={
                  <ProtectedRoute>
                    <DetailsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/technician-panel" 
                element={
                  <ProtectedRoute>
                    <TechRouteGuard>
                      <TechnicianPanel />
                    </TechRouteGuard>
                  </ProtectedRoute>
                } 
              />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
