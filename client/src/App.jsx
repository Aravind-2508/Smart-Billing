
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import MainLayout from './components/MainLayout';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import BillListScreen from './screens/BillListScreen';
import CreateBillScreen from './screens/CreateBillScreen';
import ProfileScreen from './screens/ProfileScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const PrivateRoute = ({ children, title }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="d-flex justify-content-center align-items-center vh-100"><div className="spinner-border text-primary" role="status"></div></div>;
  return user ? <MainLayout title={title}>{children}</MainLayout> : <Navigate to="/login" />;
};

const AdminRoute = ({ children, title }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="d-flex justify-content-center align-items-center vh-100"><div className="spinner-border text-primary" role="status"></div></div>;
  return user && user.role === 'admin' ? <MainLayout title={title}>{children}</MainLayout> : <Navigate to="/" />;
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />

            {/* User Routes */}
            <Route path="/dashboard" element={<PrivateRoute title="Dashboard"><DashboardScreen /></PrivateRoute>} />
            <Route path="/bills" element={<PrivateRoute title="My Bills"><BillListScreen /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute title="My Profile"><ProfileScreen /></PrivateRoute>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminRoute title="Admin Dashboard"><AdminDashboardScreen /></AdminRoute>} />
            <Route path="/admin/bills" element={<AdminRoute title="Manage Bills"><BillListScreen /></AdminRoute>} />
            <Route path="/admin/create-bill" element={<AdminRoute title="Create Bill"><CreateBillScreen /></AdminRoute>} />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} theme="colored" />
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
