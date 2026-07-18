import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Matches = lazy(() => import('./pages/Matches'));
const CrowdManagement = lazy(() => import('./pages/CrowdManagement'));
const DigitalTwin = lazy(() => import('./pages/DigitalTwin'));
const GateManagement = lazy(() => import('./pages/GateManagement'));
const Security = lazy(() => import('./pages/Security'));
const Parking = lazy(() => import('./pages/Parking'));
const Staff = lazy(() => import('./pages/Staff'));
const Maintenance = lazy(() => import('./pages/Maintenance'));
const EmergencySimulator = lazy(() => import('./pages/EmergencySimulator'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const SettingsPage = lazy(() => import('./pages/Settings'));
const VIPMovementPage = lazy(() => import('./pages/VIPMovement'));

const LoadingScreen = () => <div className="grid min-h-[40vh] place-items-center text-sm text-slate-400">Loading operations module…</div>;

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="matches" element={<Matches />} />
          <Route path="crowd-control" element={<CrowdManagement />} />
          <Route path="digital-twin" element={<DigitalTwin />} />
          <Route path="gates" element={<GateManagement />} />
          <Route path="security" element={<Security />} />
          <Route path="parking" element={<Parking />} />
          <Route path="staff" element={<Staff />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="emergency-simulator" element={<EmergencySimulator />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="vip-movement" element={<VIPMovementPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
