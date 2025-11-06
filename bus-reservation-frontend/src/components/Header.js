import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const { auth, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const slogan = 'Your journey begins with a click!';
  const [text, setText] = useState('');

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < slogan.length) {
        setText(slogan.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
    return () => clearInterval(typingInterval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login'); // Go to login page after logout
  };

  return (
    <header style={styles.header}>
      <div style={styles.topRow}>
        <div style={styles.brand}>
          <img
            src="/assets/vbrs-logo.png"
            alt="VBRS"
            style={styles.logo}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <h1 style={styles.title}>VBRS Bus Reservation</h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {auth && (
            // --- This part ONLY shows if you are logged in ---
            <div style={{ textAlign: 'right' }}>
              <span style={{ display: 'block', fontSize: '18px' }}>Welcome, {auth.fullName || auth.username}!</span>

              {auth.role === 'ROLE_ADMIN' ? (
                <Link to="/admin/dashboard" style={styles.navLink}>Admin Dashboard</Link>
              ) : (
                <Link to="/search" style={styles.navLink}>Search Buses</Link>
              )}

              <button onClick={handleLogout} style={styles.logoutButton}>
                Logout
              </button>
            </div>
          )}
          {/* The Login/Register links have been removed, as you requested */}
          <img
            src="/assets/bus-icon.png"
            alt="Bus"
            style={styles.busIcon}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 12, height: '30px' }}>
        <span style={styles.slogan}>{text}</span>
      </div>
    </header>
  );
};

// --- STYLES ---
const styles = {
  header: {
    background: '#23293a',
    color: '#fff',
    padding: '22px 28px 18px 28px',
    boxShadow: '0 4px 14px rgba(0,0,0,0.30)'
  },
  topRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 22
  },
  logo: { height: 120, width: 'auto', borderRadius: 8 },
  title: { margin: 0, fontSize: 36, fontWeight: 800 },
  busIcon: { height: 190, width: 'auto' },
  slogan: {
    color: '#ff9800',
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: 0.4
  },
  navLink: {
    color: '#6bcf7a',
    fontSize: '18px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  logoutButton: {
    background: 'transparent',
    border: 'none',
    color: '#ff9800',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '5px',
    textDecoration: 'underline',
    padding: 0
  }
};

export default Header;