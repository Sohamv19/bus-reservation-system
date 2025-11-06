import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Tabs.css';

const Tabs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'login', label: 'Sign In', path: '/login' },
    { id: 'register', label: 'Sign Up', path: '/register' },
    { id: 'admin-login', label: 'Admin Sign In', path: '/admin-login' },
    { id: 'admin-register', label: 'Admin Sign Up', path: '/admin-register' },
  ];

  return (
    <div className="tabs-container">
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${location.pathname === tab.path ? 'active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;