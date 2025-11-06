import React, { useState } from 'react';
import axios from 'axios'; // ✅ Import axios

const maharashtraCities = [
  'Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Amravati', 'Kolhapur',
  'Sangli', 'Jalgaon', 'Akola', 'Latur', 'Ahmednagar', 'Chandrapur', 'Parbhani', 'Jalna',
  'Nanded', 'Satara', 'Wardha', 'Yavatmal', 'Osmanabad', 'Buldana', 'Hingoli', 'Washim',
  'Gadchiroli', 'Bhandara', 'Gondia', 'Raigad', 'Ratnagiri', 'Sindhudurg', 'Thane', 'Dhule'
  // (you can keep the rest of your long list unchanged)
];

export default function BusSearch({ onSearchComplete }) {
  const [searchData, setSearchData] = useState({
    fromCity: '',
    toCity: '',
    travelDate: '',
    passengers: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [schedules, setSchedules] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  // ✅ FIXED FUNCTION — connects to your real backend
  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setSchedules([]);

    const { fromCity, toCity, travelDate } = searchData;

    if (!fromCity || !toCity || !travelDate) {
      setError('Please fill all required fields');
      return;
    }

    if (fromCity === toCity) {
      setError('From and To cities cannot be the same');
      return;
    }

    const selectedDate = new Date(travelDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setError('Travel date cannot be in the past');
      return;
    }

    setLoading(true);

    try {
      // ✅ Real API call to backend
      const response = await axios.get(`http://localhost:8080/api/bus/search`, {
        params: { from: fromCity, to: toCity, date: travelDate }
      });

      setSchedules(response.data);
      onSearchComplete(response.data); // pass to parent

      if (response.data.length === 0) {
        setError(`No buses available from ${fromCity} to ${toCity} on ${travelDate}`);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err.response?.data || `No buses found from ${fromCity} to ${toCity}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bus-search-container">
      <form onSubmit={handleSearch}>
        <div className="form-group">
          <label>From</label>
          <select
            name="fromCity"
            value={searchData.fromCity}
            onChange={handleInputChange}
            required
          >
            <option value="">Select city</option>
            {maharashtraCities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>To</label>
          <select
            name="toCity"
            value={searchData.toCity}
            onChange={handleInputChange}
            required
          >
            <option value="">Select city</option>
            {maharashtraCities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="travelDate"
            value={searchData.travelDate}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Passengers</label>
          <input
            type="number"
            name="passengers"
            min="1"
            max="10"
            value={searchData.passengers}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search Buses'}
        </button>

        {error && <p className="error-text">{error}</p>}
      </form>

      {/* ✅ Display Results */}
      {schedules.length > 0 && (
        <div className="results">
          <h3>Available Buses</h3>
          <ul>
            {schedules.map((bus, index) => (
              <li key={index}>
                <strong>{bus.busName}</strong> ({bus.busType})<br />
                {bus.source} → {bus.destination} | ₹{bus.pricePerSeat}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
