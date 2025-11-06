import React, { useState, useEffect } from 'react';
import { fetchRoutes, fetchSchedules, fetchPassengers } from '../services/api';
import AdminBooking from './AdminBooking';

const AdminDashboard = () => {
  const [routes, setRoutes] = useState({ from: [], to: [] });
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [schedules, setSchedules] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState('passengers');

  useEffect(() => {
    fetchRoutes().then(res => {
      const uniqueFrom = [...new Set(res.data.map(r => r.fromCity))].sort();
      const uniqueTo = [...new Set(res.data.map(r => r.toCity))].sort();
      setRoutes({ from: uniqueFrom, to: uniqueTo });
    });
  }, []);

  const handleSearch = () => {
    setLoading(true);
    setSchedules([]);
    setPassengers([]);
    setSelectedSchedule(null);
    fetchSchedules(from, to).then(res => {
      setSchedules(res.data);
      setLoading(false);
    });
  };

  const getPassengers = (schedule) => {
    setSelectedSchedule(schedule);
    setError('');
    fetchPassengers(schedule.id)
      .then(response => {
        setPassengers(response.data);
      })
      .catch(err => {
        console.error("Error fetching passengers:", err);
        setError("You do not have permission to view this list.");
      });
  };

  // Styles
  const searchStyle = { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'flex', gap: '15px', alignItems: 'center' };
  const inputStyle = { flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '16px' };
  const buttonStyle = { padding: '10px 20px', fontSize: '16px', color: 'white', background: '#007bff', border: 'none', borderRadius: '5px', cursor: 'pointer' };
  const tableStyle = { width: '100%', marginTop: '20px', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' };
  const thStyle = { background: '#f4f4f4', padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' };
  const tdStyle = { padding: '15px', borderBottom: '1px solid #eee' };
  const tabContainerStyle = { display: 'flex', gap: '10px', borderBottom: '2px solid #ccc', marginBottom: '20px' };
  const tabStyle = (tabName) => ({
    padding: '10px 20px',
    fontSize: '18px',
    cursor: 'pointer',
    border: 'none',
    background: view === tabName ? '#fff' : 'transparent',
    borderBottom: view === tabName ? '3px solid #007bff' : 'none',
    fontWeight: view === tabName ? 'bold' : 'normal'
  });
  const scheduleBoxStyle = { background: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
  const scheduleItemStyle = { background: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '10px' };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <div style={tabContainerStyle}>
        <button style={tabStyle('passengers')} onClick={() => setView('passengers')}>View Passenger Lists</button>
        <button style={tabStyle('book')} onClick={() => setView('book')}>Book for Passenger</button>
      </div>

      <div style={{...searchStyle, marginBottom: '20px'}}>
        <select style={inputStyle} value={from} onChange={e => setFrom(e.target.value)}>
          <option value="">Select Origin</option>
          {routes.from.map(city => <option key={city} value={city}>{city}</option>)}
        </select>
        <select style={inputStyle} value={to} onChange={e => setTo(e.target.value)}>
          <option value="">Select Destination</option>
          {routes.to.map(city => <option key={city} value={city} disabled={city === from}>{city}</option>)}
        </select>
        <button onClick={handleSearch} style={buttonStyle}>Search Schedules</button>
      </div>

      {loading && <p>Loading schedules...</p>}

      {view === 'passengers' && (
        <>
          {schedules.map(schedule => (
            <div key={schedule.id} style={scheduleBoxStyle}>
              <div>
                <strong>{schedule.bus.busName}</strong> ({schedule.route.fromCity} to {schedule.route.toCity})
                <br />
                {schedule.departureTime} - {schedule.arrivalTime}
              </div>
              <button onClick={() => getPassengers(schedule)} style={buttonStyle}>View Passengers</button>
            </div>
          ))}
          {selectedSchedule && (
            <div style={{ marginTop: '30px' }}>
              <h3>Passenger List for {selectedSchedule.bus.busName}</h3>
              {error && <p style={{color: 'red'}}>{error}</p>}
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Booking ID</th>
                    <th style={thStyle}>Seat #</th>
                    <th style={thStyle}>Passenger Name</th>
                    <th style={thStyle}>Username</th>
                    <th style={thStyle}>Phone</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {passengers.length > 0 ? passengers.map(p => (
                    <tr key={p.bookingId}>
                      <td style={tdStyle}>{p.bookingId}</td>
                      <td style={tdStyle}>{p.seatNumber}</td>
                      <td style={tdStyle}>{p.passengerName || 'N/A'}</td>
                      <td style={tdStyle}>{p.username}</td>
                      <td style={tdStyle}>{p.userPhone || 'N/A'}</td>
                      <td style={tdStyle}>{p.userEmail}</td>
                      <td style={tdStyle}>{p.status}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="7" style={{...tdStyle, textAlign: 'center'}}>No passengers have booked this schedule yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {view === 'book' && (
        <>
          <h3>Select a Schedule to Book</h3>
          {schedules.map(schedule => (
            <div key={schedule.id} style={scheduleItemStyle}>
              <strong>{schedule.bus.busName}</strong> ({schedule.route.fromCity} to {schedule.route.toCity})
              <AdminBooking schedule={schedule} />
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;