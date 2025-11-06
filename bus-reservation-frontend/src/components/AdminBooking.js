import React, { useState } from 'react';
import { adminBookForPassenger } from '../services/api';
import SeatMap from './SeatMap'; // <-- IMPORT THE SEATMAP

const AdminBooking = ({ schedule }) => {
  const [travelDate, setTravelDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengerName, setPassengerName] = useState('');
  const [passengerEmail, setPassengerEmail] = useState('');
  const [selectedSeat, setSelectedSeat] = useState(null); // This will be set by SeatMap
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedSeat) {
      setError('Please select a seat from the map.');
      return;
    }

    const bookingRequest = {
      scheduleId: schedule.id,
      seatNumber: selectedSeat,
      travelDate: travelDate,
      passengerName: passengerName,
      passengerEmail: passengerEmail
    };

    try {
      const response = await adminBookForPassenger(bookingRequest);
      setSuccess(`Booking confirmed for ${response.data.passengerName} in seat ${response.data.seatNumber}. Status: PAID`);
      setPassengerName('');
      setPassengerEmail('');
      setSelectedSeat(null);
      // We need to force SeatMap to refresh, a simple key change will do
      setTravelDate(new Date().toISOString().split('T')[0]);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Check if seat is taken or email is valid.");
    }
  };

  // Styles
  const formStyle = { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginTop: '20px' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '16px', boxSizing: 'border-box', marginBottom: '15px' };
  const buttonStyle = { padding: '10px 20px', fontSize: '16px', color: 'white', background: '#28a745', border: 'none', borderRadius: '5px', cursor: 'pointer' };

  return (
    <div style={formStyle}>
      <h4>Book for Passenger (Schedule: {schedule.id})</h4>
      {error && <p style={{color: 'red'}}>{error}</p>}
      {success && <p style={{color: 'green'}}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Passenger Full Name</label>
        <input type="text" style={inputStyle} value={passengerName} onChange={e => setPassengerName(e.target.value)} required />

        <label>Passenger's Registered Email</label>
        <input type="email" style={inputStyle} value={passengerEmail} onChange={e => setPassengerEmail(e.target.value)} required />

        <label>Travel Date</label>
        <input type="date" style={inputStyle} value={travelDate} onChange={e => setTravelDate(e.target.value)} required />

        <label>Select Seat</label>
        <p>Selected Seat: <strong>{selectedSeat || 'None'}</strong></p>

        {/* --- THIS IS THE NEW PART --- */}
        <SeatMap
          key={travelDate} // This forces a refresh when the date changes
          schedule={schedule}
          travelDate={travelDate}
          selectionMode={true} // Use admin "select" mode
          onSeatSelect={setSelectedSeat} // Pass the callback function
        />

        <button type="submit" style={{...buttonStyle, marginTop: '20px'}}>
          Confirm Booking (Mark as PAID)
        </button>
      </form>
    </div>
  );
};

export default AdminBooking;