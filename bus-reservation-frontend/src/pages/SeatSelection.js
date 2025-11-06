import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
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
  const [busDetails, setBusDetails] = useState(null);

  const PRICE_PER_SEAT = 600;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');

      // Simulate network delay for professional feel
      await new Promise(resolve => setTimeout(resolve, 800));

      const seatsResponse = await axios.get(
        `http://localhost:8080/api/booking/seats?scheduleId=${scheduleId}&travelDate=${travelDate}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookedSeats(seatsResponse.data);

      setBusDetails({
        name: 'Volvo Multi-Axle Semi Sleeper',
        type: 'AC Sleeper (2+1)',
        rating: 4.5
      });

      setLoading(false);
    } catch (error) {
      console.error('Failed to load data:', error);
      setLoading(false);
    }
  };

  const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length >= 6) {
        alert('You can select maximum 6 seats at a time');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    navigate('/passenger-details', {
      state: {
        scheduleId,
        travelDate,
        selectedSeats: selectedSeats.sort((a, b) => a - b),
        pricePerSeat: PRICE_PER_SEAT,
        totalAmount: selectedSeats.length * PRICE_PER_SEAT
      }
    });
  };

  const renderBusLayout = () => {
    const lowerDeck = [];
    const upperDeck = [];

    // Lower deck: Rows 1-10 (seats 1-30)
    for (let row = 1; row <= 10; row++) {
      const rowSeats = [];
      for (let col = 0; col < 3; col++) {
        const seatNum = (row - 1) * 3 + col + 1;
        if (seatNum <= 30) {
          rowSeats.push(renderSeat(seatNum));
        }
      }
      lowerDeck.push(
        <div key={`lower-${row}`} className="seat-row">
          {rowSeats}
        </div>
      );
    }

    // Upper deck: Rows 11-13 (seats 31-40)
    for (let row = 11; row <= 13; row++) {
      const rowSeats = [];
      for (let col = 0; col < 3; col++) {
        const seatNum = (row - 1) * 3 + col + 1;
        if (seatNum <= 40) {
          rowSeats.push(renderSeat(seatNum));
        }
      }
      upperDeck.push(
        <div key={`upper-${row}`} className="seat-row">
          {rowSeats}
        </div>
      );
    }

    return (
      <div className="bus-layout">
        <div className="deck">
          <div className="deck-header">
            <span>🚗 Lower Deck</span>
          </div>
          <div className="deck-seats">{lowerDeck}</div>
        </div>

        <div className="deck">
          <div className="deck-header">
            <span>✈️ Upper Deck</span>
          </div>
          <div className="deck-seats">{upperDeck}</div>
        </div>
      </div>
    );
  };

  const renderSeat = (seatNum) => {
    const isBooked = bookedSeats.includes(seatNum);
    const isSelected = selectedSeats.includes(seatNum);

    return (
      <div
        key={seatNum}
        className={`seat ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => handleSeatClick(seatNum)}
      >
        <div className="seat-icon">🪑</div>
        <div className="seat-number">{seatNum}</div>
      </div>
    );
  };

  if (loading) {
    return <LoadingSpinner message="Loading available seats..." />;
  }

  return (
    <div className="seat-selection-container">
      <div className="seat-selection-header">
        <button onClick={() => navigate(-1)} className="back-button">← Back</button>
        <h2>Select Your Seats</h2>
        <div className="bus-info">
          <h3>{busDetails?.name}</h3>
          <p>{busDetails?.type} • ⭐ {busDetails?.rating}</p>
        </div>
      </div>

      <div className="content-wrapper">
        <div className="seat-layout-section">
          <div className="legend">
            <div className="legend-item">
              <div className="seat available"><span>🪑</span></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"><span>🪑</span></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"><span>🪑</span></div>
              <span>Booked</span>
            </div>
          </div>

          {renderBusLayout()}
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>

          {selectedSeats.length > 0 ? (
            <>
              <div className="selected-seats-list">
                <h4>Selected Seats ({selectedSeats.length})</h4>
                <div className="seat-tags">
                  {selectedSeats.sort((a, b) => a - b).map(seat => (
                    <span key={seat} className="seat-tag">
                      {seat}
                      <button onClick={() => handleSeatClick(seat)}>×</button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>Seat Price ({selectedSeats.length} × ₹{PRICE_PER_SEAT})</span>
                  <span>₹{selectedSeats.length * PRICE_PER_SEAT}</span>
                </div>
                <div className="price-row total">
                  <span><strong>Total Amount</strong></span>
                  <span><strong>₹{selectedSeats.length * PRICE_PER_SEAT}</strong></span>
                </div>
              </div>

              <button onClick={handleContinue} className="continue-button">
                Continue to Passenger Details →
              </button>
            </>
          ) : (
            <div className="empty-selection">
              <p>👆 Select seats to continue</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
