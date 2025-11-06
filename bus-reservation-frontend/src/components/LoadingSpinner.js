import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = "Loading...", fullScreen = true }) => {
  return (
    <div className={fullScreen ? "spinner-overlay" : "spinner-container"}>
      <div className="spinner-content">
        <div className="spinner"></div>
        <p className="spinner-message">{message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
