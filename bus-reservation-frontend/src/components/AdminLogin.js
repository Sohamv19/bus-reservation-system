import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await api.post('/auth/login', formData);
      const { token, role, username, email, fullName, id } = response.data;

      if (role !== 'ROLE_ADMIN') {
        setIsLoading(false);
        setError('Access denied. Admin privileges required.');
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ id, username, email, fullName, role }));

      setAuth({ id, username, email, fullName, role, token });

      setIsLoading(false);
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 300);
    } catch (err) {
      setIsLoading(false);
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="admin-login-container">
      {isLoading && <LoadingSpinner message="Authenticating admin..." />}

      <div className="admin-login-wrapper">
        {/* Left Side - Branding */}
        <div className="admin-branding">
          <div className="brand-content">
            <div className="brand-icon">🛡️</div>
            <h1>Admin Portal</h1>
            <p>Secure access to system administration. Manage buses, routes, schedules, and bookings.</p>
            <div className="admin-features">
              <div className="admin-feature">
                <span className="feature-icon">📊</span>
                <span>Dashboard Analytics</span>
              </div>
              <div className="admin-feature">
                <span className="feature-icon">🚌</span>
                <span>Fleet Management</span>
              </div>
              <div className="admin-feature">
                <span className="feature-icon">📋</span>
                <span>Booking Overview</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="admin-form-section">
          <div className="admin-card">
            <h2>Admin Sign In</h2>
            <p className="admin-subtitle">Enter your admin credentials</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Admin Username</label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    placeholder="Admin username"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
              </div>

              {error && <div className="error-alert">{error}</div>}

              <button type="submit" className="admin-btn" disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Sign In as Admin'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
