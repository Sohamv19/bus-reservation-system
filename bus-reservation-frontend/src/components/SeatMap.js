import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import './SeatMap.css';

const SeatMap = () => {
  const { scheduleId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const travelDate = searchParams.get('date');

  const [schedule, setSchedule] = useState(null);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectingSeats, setSelectingSeats] = useState(false);
  const [passengers, setPassengers] = useState([
    { name: '', age: '', contact: '', email: '', type: 'ADULT', requiresTicket: true }
  ]);

  useEffect(() => {
    loadScheduleDetails();
  }, [scheduleId]);

  const loadScheduleDetails = async () => {
    try {
      const response = await api.get(`/bus/schedules/${scheduleId}`);
      console.log('✅ Schedule loaded:', response.data);
      setSchedule(response.data);
      setLoading(false);
    } catch (error) {
      console.error('❌ Failed to load schedule:', error);
      setLoading(false);
    }
  };

  const handleSeatClick = async (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;
    if (selectingSeats) return; // Prevent clicking while loading

    setSelectingSeats(true);

    // Simulate network delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 300));

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
      setPassengers(passengers.slice(0, selectedSeats.length - 1));
    } else {
      if (selectedSeats.length < 6) {
        setSelectedSeats([...selectedSeats, seatNumber]);
        setPassengers([
          ...passengers,
          { name: '', age: '', contact: '', email: '', type: 'ADULT', requiresTicket: true }
        ]);
      } else {
        alert('Maximum 6 seats can be selected');
      }
    }

    setSelectingSeats(false);
  };

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;

    // Auto-set requiresTicket based on age and type
    if (field === 'age' || field === 'type') {
      const age = parseInt(value);
      updatedPassengers[index].requiresTicket = !(age < 5); // Children under 5 don't need ticket
    }

    setPassengers(updatedPassengers);
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    // Validate all passengers
    for (let passenger of passengers) {
      if (!passenger.name || !passenger.age || !passenger.contact) {
        alert('Please fill all passenger details');
        return;
      }
    }

    try {
      const bookingData = {
        scheduleId: parseInt(scheduleId),
        seatNumbers: selectedSeats,
        passengers: passengers,
        travelDate: travelDate
      };

      const response = await api.post('/booking', bookingData);
      console.log('✅ Booking successful:', response.data);

      // Navigate to payment with booking ID
      navigate(`/payment/${response.data.id}?amount=${calculateTotal()}`);
    } catch (error) {
      console.error('❌ Booking failed:', error);
      alert('Booking failed: ' + (error.response?.data?.message || 'Try again'));
    }
  };

  const calculateTotal = () => {
    if (!schedule) return 0;
    return passengers.filter(p => p.requiresTicket).length * schedule.bus.pricePerSeat;
  };

  const renderSeaterLayout = () => {
    const totalSeats = schedule?.bus?.totalSeats || 40;
    const rows = Math.ceil(totalSeats / 4);
    const seats = [];

    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let col = 0; col < 4; col++) {
        const seatNum = row * 4 + col + 1;
        if (seatNum <= totalSeats) {
          if (col === 2) {
            rowSeats.push(<div key={`aisle-${row}`} className="seat-aisle"></div>);
          }
          const isBooked = bookedSeats.includes(seatNum);
          const isSelected = selectedSeats.includes(seatNum);

          rowSeats.push(
            <button
              key={seatNum}
              className={`seat ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''} ${selectingSeats && isSelected ? 'loading' : ''}`}
              onClick={() => handleSeatClick(seatNum)}
              disabled={isBooked || selectingSeats}
              title={isBooked ? 'Already booked' : `Seat ${seatNum}`}
            >
              <span className="seat-icon">💺</span>
              <span className="seat-number">{seatNum}</span>
            </button>
          );
        }
      }
      seats.push(
        <div key={`row-${row}`} className="seat-row">
          {rowSeats}
        </div>
      );
    }
    return seats;
  };

  const renderSleeperLayout = () => {
    const totalSeats = schedule?.bus?.totalSeats || 30;
    const rows = Math.ceil(totalSeats / 6);
    const seats = [];

    for (let row = 0; row < rows; row++) {
      const upperRow = [];
      const lowerRow = [];

      for (let col = 0; col < 3; col++) {
        const lowerSeatNum = row * 6 + col * 2 + 1;
        const upperSeatNum = lowerSeatNum + 1;

        if (lowerSeatNum <= totalSeats) {
          const isBooked = bookedSeats.includes(lowerSeatNum);
          const isSelected = selectedSeats.includes(lowerSeatNum);

          lowerRow.push(
            <button
              key={lowerSeatNum}
              className={`sleeper-seat lower ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSeatClick(lowerSeatNum)}
              disabled={isBooked || selectingSeats}
            >
              <span className="sleeper-icon">🛏️</span>
              <span className="seat-label">{lowerSeatNum}L</span>
            </button>
          );
        }

        if (upperSeatNum <= totalSeats) {
          const isBooked = bookedSeats.includes(upperSeatNum);
          const isSelected = selectedSeats.includes(upperSeatNum);

          upperRow.push(
            <button
              key={upperSeatNum}
              className={`sleeper-seat upper ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSeatClick(upperSeatNum)}
              disabled={isBooked || selectingSeats}
            >
              <span className="sleeper-icon">🛏️</span>
              <span className="seat-label">{upperSeatNum}U</span>
            </button>
          );
        }

        if (col === 1) {
          lowerRow.push(<div key={`aisle-lower-${row}`} className="sleeper-aisle"></div>);
          upperRow.push(<div key={`aisle-upper-${row}`} className="sleeper-aisle"></div>);
        }
      }

      seats.push(
        <div key={`deck-${row}`} className="sleeper-deck">
          <div className="upper-deck">{upperRow}</div>
          <div className="lower-deck">{lowerRow}</div>
        </div>
      );
    }
    return seats;
  };

  if (loading) {
    return (
      <div className="seatmap-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading bus seats...</p>
        </div>
      </div>
    );
  }

  if (!schedule) {
    return (
      <div className="seatmap-container">
        <div className="error">Schedule not found</div>
      </div>
    );
  }

  const isSleeper = schedule.bus.busType.toLowerCase().includes('sleeper');
  const totalPassengers = passengers.length;
  const ticketRequiredCount = passengers.filter(p => p.requiresTicket).length;
  const totalAmount = calculateTotal();

  return (
    <div className="seatmap-container">
      <div className="bus-info-header">
        <h2>{schedule.bus.busName}</h2>
        <p>{schedule.route.fromCity} → {schedule.route.toCity}</p>
        <div className="journey-info">
          <span>🕒 {schedule.departureTime}</span>
          <span>📅 {travelDate}</span>
          <span>💺 {schedule.bus.busType}</span>
        </div>
      </div>

      <div className="seatmap-main">
        <div className="seats-section">
          <div className="legend">
            <div className="legend-item">
              <div className="seat available-demo"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected-demo"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked-demo"></div>
              <span>Booked</span>
            </div>
          </div>

          <div className={`bus-layout ${isSleeper ? 'sleeper-bus' : 'seater-bus'}`}>
            <div className="driver-cabin">🚌 Driver</div>
            {isSleeper ? renderSleeperLayout() : renderSeaterLayout()}
          </div>
        </div>

        <div className="booking-panel">
          <h3>Passenger Details</h3>

          <div className="passengers-list">
            {passengers.map((passenger, index) => (
              <div key={index} className="passenger-form">
                <h4>Passenger {index + 1} - Seat {selectedSeats[index] || '?'}</h4>

                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input
                      type="text"
                      value={passenger.name}
                      onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                      placeholder="Full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      value={passenger.age}
                      onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                      placeholder="Age"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Type</label>
                    <select
                      value={passenger.type}
                      onChange={(e) => handlePassengerChange(index, 'type', e.target.value)}
                    >
                      <option value="ADULT">Adult</option>
                      <option value="CHILD">Child (2-12 years)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Contact *</label>
                    <input
                      type="tel"
                      value={passenger.contact}
                      onChange={(e) => handlePassengerChange(index, 'contact', e.target.value)}
                      placeholder="Mobile number"
                      pattern="[0-9]{10}"
                      required
                    />
                  </div>
                </div>

                {passenger.requiresTicket ? (
                  <p className="ticket-info">✅ Ticket required - ₹{schedule.bus.pricePerSeat}</p>
                ) : (
                  <p className="ticket-info free">🎉 Free! (Child under 5 years)</p>
                )}
              </div>
            ))}
          </div>

          <div className="booking-summary">
            <h4>Booking Summary</h4>
            <div className="summary-row">
              <span>Total Passengers:</span>
              <strong>{totalPassengers}</strong>
            </div>
            <div className="summary-row">
              <span>Tickets Required:</span>
              <strong>{ticketRequiredCount}</strong>
            </div>
            <div className="summary-row">
              <span>Price per Ticket:</span>
              <strong>₹{schedule.bus.pricePerSeat}</strong>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <strong>₹{totalAmount}</strong>
            </div>
          </div>

          <button
            className="book-now-btn"
            onClick={handleBooking}
            disabled={selectedSeats.length === 0 || selectingSeats}
          >
            {selectingSeats ? '⏳ Processing...' : `Proceed to Pay - ₹${totalAmount}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatMap;
