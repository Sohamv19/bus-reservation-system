import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Tabs from './components/Tabs';
import UserLogin from './components/UserLogin';
import UserRegistration from './components/UserRegistration';
import AdminLogin from './components/AdminLogin';
import AdminRegistration from './components/AdminRegistration';
import RouteSearch from './components/RouteSearch';
import AdminDashboard from './components/AdminDashboard';
import SeatMap from './components/SeatMap';
import Payment from './components/Payment';
import { AuthProvider, AuthContext } from './context/AuthContext';

// This layout handles the Login/Register pages
function AuthLayout() {
  const location = useLocation();
  const { auth } = useContext(AuthContext);

  if (auth) {
    return auth.role === 'ROLE_ADMIN' ?
      <Navigate to="/admin-dashboard" replace /> :
      <Navigate to="/search" replace />;
  }

  return (
    <div className="auth-container">
      <Tabs />
      <Outlet />
    </div>
  );
}

// This layout handles pages after login
function MainLayout() {
  const { auth } = useContext(AuthContext);

  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<UserLogin />} />
            <Route path="/register" element={<UserRegistration />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-register" element={<AdminRegistration />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<MainLayout />}>
            <Route path="/search" element={<RouteSearch />} />
            <Route path="/seat-selection/:scheduleId" element={<SeatMap />} />
            <Route path="/payment/:bookingId" element={<Payment />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
          </Route>

          {/* 404 Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
