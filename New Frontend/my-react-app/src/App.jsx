import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import AddConnection from './pages/customer/AddConnection';
import Bills from './pages/customer/Bills';
import Payment from './pages/customer/Payment';
import DunningLogs from './pages/customer/DunningLogs';
import Notifications from './pages/customer/Notifications';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ViewCustomers from './pages/admin/ViewCustomers';
import DunningRules from './pages/admin/DunningRules';
import Connections from './pages/admin/Connections';
import DunningLogsAdmin from './pages/admin/DunningLogsAdmin';
import CuringLogs from './pages/admin/CuringLogs';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Customer Protected Routes */}
              <Route
                path="/customer"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <CustomerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/add-connection"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <AddConnection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/bills/:connectionId"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <Bills />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/payment/:billId"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <Payment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/dunning-logs"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <DunningLogs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/notifications"
                element={
                  <ProtectedRoute role="CUSTOMER">
                    <Notifications />
                  </ProtectedRoute>
                }
              />

              {/* Admin Protected Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute role="ADMIN">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/customers"
                element={
                  <ProtectedRoute role="ADMIN">
                    <ViewCustomers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dunning-rules"
                element={
                  <ProtectedRoute role="ADMIN">
                    <DunningRules />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/connections"
                element={
                  <ProtectedRoute role="ADMIN">
                    <Connections />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dunning-logs"
                element={
                  <ProtectedRoute role="ADMIN">
                    <DunningLogsAdmin />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/curing-logs"
                element={
                  <ProtectedRoute role="ADMIN">
                    <CuringLogs />
                  </ProtectedRoute>
                }
              />

              {/* Fallback Route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;