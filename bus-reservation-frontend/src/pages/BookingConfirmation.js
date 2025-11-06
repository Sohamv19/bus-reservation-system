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
import PaymentPage from './pages/PaymentPage';
import BookingConfirmation from './pages/BookingConfirmation';
import { AuthProvider, AuthContext } from './context/AuthContext';

// This layout handles the Login/Register pages
function AuthLayout() {
  const location = useLocation();
  const { auth } = useContext(AuthContext);

  if (auth) {
    return auth.role === 'ROLE_ADMIN' ? <Navigate to="/admin/dashboard" /> : <Navigate to="/search" />;
  }

  const renderAuthContent = () => {
    switch (location.pathname) {
      case '/register':
        return <UserRegistration />;
      case '/admin-login':
        return <AdminLogin />;
      case '/admin-register':
        return <AdminRegistration />;
      case '/login':
      default:
        return <UserLogin />;
    }
  };

  return (
    <>
      <Header />
      <Tabs />
      <div className="content-area">{renderAuthContent()}</div>
    </>
  );
}

// This protects routes that REQUIRE a login (like booking)
function PrivateRoute({ children }) {
  const { auth } = useContext(AuthContext);
  return auth ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            {/* Authentication routes */}
            <Route path="/login" element={<AuthLayout />} />
            <Route path="/register" element={<AuthLayout />} />
            <Route path="/admin-login" element={<AuthLayout />} />
            <Route path="/admin-register" element={<AuthLayout />} />

            {/* Main user application route (now private) */}
            <Route
              path="/search"
              element={
                <PrivateRoute>
                  <Header />
                  <div className="content-area">
                    <RouteSearch />
                  </div>
                </PrivateRoute>
              }
            />

            {/* Main admin application route (private) */}
            <Route
              path="/admin/dashboard"
              element={
                <PrivateRoute>
                  <Header />
                  <div className="content-area">
                    <AdminDashboard />
                  </div>
                </PrivateRoute>
              }
            />

            {/* Private Payment Routes */}
            <Route
              path="/payment"
              element={
                <PrivateRoute>
                  <Header />
                  <div className="content-area">
                    <PaymentPage />
                  </div>
                </PrivateRoute>
              }
            />
            <Route
              path="/booking-confirmation"
              element={
                <PrivateRoute>
                  <Header />
                  <div className="content-area">
                    <BookingConfirmation />
                  </div>
                </PrivateRoute>
              }
            />
            {/* Add other private routes here (e.g., /booking-success) */}

            {/* Default route redirects to login */}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;