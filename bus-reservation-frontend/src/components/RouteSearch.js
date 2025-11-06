import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './RouteSearch.css';

const RouteSearch = () => {
  const navigate = useNavigate();
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: ''
  });
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    loadRoutes();
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, date: today }));
  }, []);

  const loadRoutes = async () => {
    try {
      const response = await api.get('/bus/routes');
      console.log('✅ Routes loaded:', response.data);
      setRoutes(response.data);
    } catch (error) {
      console.error('❌ Failed to load routes:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!formData.from || !formData.to || !formData.date) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const response = await api.get('/bus/schedules', {
        params: { from: formData.from, to: formData.to }
      });
      console.log('✅ Schedules found:', response.data);
      setSchedules(response.data || []);
    } catch (error) {
      console.error('❌ Failed to search schedules:', error);
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (scheduleId) => {
    navigate(`/seat-selection/${scheduleId}?date=${formData.date}`);
  };

  const cities = [...new Set(routes.flatMap(r => [r.fromCity, r.toCity]))];
  console.log('Cities available:', cities);

  return (
    <div className="route-search-container">
      <div className="animated-bg">
        <div className="bus-animation">
          <div className="bus">🚌</div>
          <div className="road"></div>
        </div>
      </div>

      <div className="search-section">
        <div className="search-card">
          <h1>Find Your Perfect Journey</h1>
          <p className="subtitle">Book bus tickets across India at best prices</p>

          <form onSubmit={handleSearch} className="search-form">
            <div className="form-grid">
              <div className="input-wrapper">
                <label>📍 From</label>
                <select name="from" value={formData.from} onChange={handleChange} required>
                  <option value="">Select source city</option>
                  {cities.map((city, index) => (
                    <option key={`from-${city}-${index}`} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="input-wrapper">
                <label>📍 To</label>
                <select name="to" value={formData.to} onChange={handleChange} required>
                  <option value="">Select destination</option>
                  {cities.map((city, index) => (
                    <option key={`to-${city}-${index}`} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="input-wrapper">
                <label>📅 Journey Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search Buses'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {searched && schedules.length === 0 && !loading && (
        <div className="no-buses-section">
          <p className="no-buses-message">❌ No buses available from <strong>{formData.from}</strong> to <strong>{formData.to}</strong></p>
        </div>
      )}

      {schedules.length > 0 && (
        <div className="results-section">
          <h2>{schedules.length} Buses Found</h2>
          <div className="bus-list">
            {schedules.map(schedule => (
              <div key={schedule.id} className="bus-card">
                <div className="bus-info">
                  <h3>{schedule.bus.busName}</h3>
                  <p className="bus-type">{schedule.bus.busType} • {schedule.bus.totalSeats} Seats</p>
                </div>
                <div className="time-info">
                  <div className="time-block">
                    <span className="time">{schedule.departureTime}</span>
                    <span className="city">{schedule.route.fromCity}</span>
                  </div>
                  <div className="duration">
                    <div className="arrow">→</div>
                    <span>{schedule.route.estimatedDuration}</span>
                  </div>
                  <div className="time-block">
                    <span className="time">{schedule.arrivalTime}</span>
                    <span className="city">{schedule.route.toCity}</span>
                  </div>
                </div>
                <div className="price-section">
                  <div className="price">₹{schedule.bus.pricePerSeat}</div>
                  <button className="book-btn" onClick={() => handleBookNow(schedule.id)}>
                    Select Seats
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteSearch;
