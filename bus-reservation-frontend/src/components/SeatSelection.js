import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './SeatSelection.css';

const SeatSelection = () => {
  const { scheduleId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const travelDate = searchParams.get('date');

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookedSeats();
  }, [scheduleId, travelDate]);

  const loadBookedSeats = async () => {
    setLoading(true);
    try {
      const response = await api.get('/booking/seats', {
        params: { scheduleId, travelDate }
      });
      setBookedSeats(response.data);
    } catch (error) {
      console.error('Failed to load booked seats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length >= 6) {
        alert('Maximum 6 seats can be selected at once');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    navigate('/passenger-details', {
      state: {
        scheduleId,
        travelDate,
        selectedSeats,
        pricePerSeat: 600
      }
    });
  };

  // Realistic bus layout (2+2 seating, driver side, last row 5 seats)
  const renderBusLayout = () => {
    const rows = [];

    // Driver section
    rows.push(
      <div key="driver" className="driver-section">
        <div className="driver-icon">🚗</div>
        <span>Driver</span>
      </div>
    );

    // Rows 1-10 (2+2 layout)
    for (let row = 1; row <= 10; row++) {
      const leftSeats = [(row - 1) * 4 + 1, (row - 1) * 4 + 2];
      const rightSeats = [(row - 1) * 4 + 3, (row - 1) * 4 + 4];

      rows.push(
        <div key={`row-${row}`} className="seat-row">
          <div className="seat-column left">
            {leftSeats.map(seat => renderSeat(seat))}
          </div>
          <div className="aisle"></div>
          <div className="seat-column right">
            {rightSeats.map(seat => renderSeat(seat))}
          </div>
        </div>
      );
    }

    // Last row (5 seats - 2+3 layout)
    rows.push(
      <div key="last-row" className="seat-row last-row">
        <div className="seat-column left">
          {[41, 42].map(seat => renderSeat(seat))}
        </div>
        <div className="aisle-small"></div>
        <div className="seat-column right-wide">
          {[43, 44, 45].map(seat => renderSeat(seat))}
        </div>
      </div>
    );

    return rows;
  };

  const renderSeat = (seatNumber) => {
    const isBooked = bookedSeats.includes(seatNumber);
    const isSelected = selectedSeats.includes(seatNumber);

    return (
      <div
        key={seatNumber}
        className={`seat ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => handleSeatClick(seatNumber)}
      >
        <div className="seat-icon">💺</div>
        <span className="seat-number">{seatNumber}</span>
      </div>
    );
  };

  if (loading) {
    return <LoadingSpinner message="Loading seat availability..." />;
  }

  const totalPrice = selectedSeats.length * 600;

  return (
    <div className="seat-selection-container">
      <div className="seat-selection-content">
        <div className="bus-layout-section">
          <h2>Select Your Seats</h2>
          <p className="travel-date">Travel Date: <strong>{travelDate}</strong></p>

          <div className="legend">
            <div className="legend-item">
              <div className="seat available"><div className="seat-icon">💺</div></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"><div className="seat-icon">💺</div></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"><div className="seat-icon">💺</div></div>
              <span>Booked</span>
            </div>
          </div>

          <div className="bus-layout">
            {renderBusLayout()}
          </div>
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>

          {selectedSeats.length > 0 ? (
            <>
              <div className="summary-item">
                <span>Selected Seats:</span>
                <span className="selected-seats-list">
                  {selectedSeats.sort((a, b) => a - b).join(', ')}
                </span>
              </div>
              <div className="summary-item">
                <span>Number of Seats:</span>
                <span>{selectedSeats.length}</span>
              </div>
              <div className="summary-item">
                <span>Price per Seat:</span>
                <span>₹600</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-item total">
                <span>Total Amount:</span>
                <span>₹{totalPrice}</span>
              </div>
              <button className="proceed-button" onClick={handleProceed}>
                Proceed to Passenger Details →
              </button>
            </>
          ) : (
            <p className="no-selection">Please select seats to continue</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
