import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './UserLogin.css';

const UserLogin = () => {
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

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ id, username, email, fullName, role }));

      setAuth({ id, username, email, fullName, role, token });

      console.log('✅ Login successful');
      setIsLoading(false);

      setTimeout(() => {
        navigate('/search');
      }, 300);
    } catch (err) {
      console.error('❌ Login error:', err.response?.data);
      setIsLoading(false);
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="modern-login-container">
      {isLoading && <LoadingSpinner message="Logging you in..." />}

      <div className="modern-login-wrapper">
        {/* Left Side - Branding */}
        <div className="login-branding">
          <div className="brand-content">
            <div className="brand-icon">🚌</div>
            <h1>Welcome Back!</h1>
            <p>Book your journey with ease. Fast, secure, and reliable bus booking platform.</p>
            <div className="feature-list">
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span>Real-time seat availability</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span>Secure payment gateway</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span>Instant booking confirmation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-section">
          <div className="login-card">
            <h2>Sign In</h2>
            <p className="login-subtitle">Enter your credentials to access your account</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Username or Email</label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    placeholder="Enter your username"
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
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {error && <div className="error-alert">{error}</div>}

              <button type="submit" className="login-btn" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="form-footer">
              <p>Don't have an account? <span onClick={() => navigate('/register')}>Create one</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
