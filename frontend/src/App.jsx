import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import DashboardLayout from './components/DashboardLayout';
import Patients from './components/Patients';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import Landing from './components/Landing';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Explainability from './components/Explainability';

const DashboardRedirect = () => {
  return <Navigate to="/dashboard/prediction" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardRedirect />} />
            <Route path="prediction" element={<Dashboard />} />
            <Route path="patients" element={<Patients />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="explainability" element={<Explainability />} />
          </Route>
        </Route>

        {/* Catch-all - redirect to landing or dashboard if logged in */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
