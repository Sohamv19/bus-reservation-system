import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import SuccessModal from './SuccessModal';
import './AdminRegistration.css';

const AdminRegistration = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    adminCode: ''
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
      const registrationData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        fullName: `${formData.firstName} ${formData.lastName}`.trim(),
        phoneNumber: formData.phoneNumber,
        adminCode: formData.adminCode
      };

      await api.post('/auth/admin-register', registrationData);
      setIsLoading(false);
      setShowSuccess(true);
    } catch (err) {
      setIsLoading(false);
      setError(err.response?.data || 'Admin registration failed. Please check your admin code.');
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/admin-login');
  };

  return (
    <div className="admin-register-container">
      {isLoading && <LoadingSpinner message="Creating admin account..." />}

      <SuccessModal
        isOpen={showSuccess}
        onClose={handleSuccessClose}
        title="Admin Registration Successful!"
        message="Your admin account has been created. Please login to access the dashboard."
        buttonText="Go to Admin Login"
      />

      <div className="admin-register-wrapper">
        <div className="admin-register-branding">
          <div className="brand-content">
            <div className="brand-icon">🛡️</div>
            <h1>Admin Registration</h1>
            <p>Create your admin account with exclusive access to system management and analytics.</p>
            <div className="admin-perks">
              <div className="perk-item">
                <span className="perk-icon">✓</span>
                <span>Full system control</span>
              </div>
              <div className="perk-item">
                <span className="perk-icon">✓</span>
                <span>Real-time analytics</span>
              </div>
              <div className="perk-item">
                <span className="perk-icon">✓</span>
                <span>User management</span>
              </div>
              <div className="perk-item">
                <span className="perk-icon">✓</span>
                <span>Revenue tracking</span>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-register-form-section">
          <div className="admin-register-card">
            <h2>Create Admin Account</h2>
            <p className="admin-register-subtitle">Fill in your details to get started</p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="input-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First name"
                  />
                </div>

                <div className="input-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Admin Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  placeholder="Choose admin username"
                />
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="admin@example.com"
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                  placeholder="Min 6 characters"
                />
              </div>

              <div className="input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile"
                />
              </div>

              <div className="input-group admin-code-group">
                <label>Admin Verification Code 🔐</label>
                <input
                  type="text"
                  name="adminCode"
                  value={formData.adminCode}
                  onChange={handleChange}
                  required
                  placeholder="Enter admin code (SECRET-123)"
                  className="admin-code-input"
                />
                <small className="admin-code-hint">Contact system administrator for the code</small>
              </div>

              {error && <div className="error-alert">{error}</div>}

              <button type="submit" className="admin-register-btn" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Create Admin Account'}
              </button>
            </form>

            <div className="form-footer">
              <p>Already have an admin account? <span onClick={() => navigate('/admin-login')}>Sign in</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRegistration;
