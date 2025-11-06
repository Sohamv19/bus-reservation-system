import React, { useState } from 'react';
import SeatMap from './SeatMap';

const ScheduleList = ({ schedules, travelDate }) => {
  const [viewingSeatsFor, setViewingSeatsFor] = useState(null);

  const toggleSeatMap = (scheduleId) => {
    if (viewingSeatsFor === scheduleId) {
      setViewingSeatsFor(null); // Hide if already showing
    } else {
      setViewingSeatsFor(scheduleId); // Show for this schedule
    }
  };

  if (!schedules || schedules.length === 0) {
    return <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>No buses found for the selected route.</div>;
  }

  const cardStyle = {
    background: '#fff',
    border: '1px solid #eee',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    margin: '20px auto',
    padding: '20px',
    maxWidth: '900px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: '20px',
    alignItems: 'center'
  };

  const timeStyle = {
    fontSize: '22px',
    fontWeight: '700',
    color: '#333'
  };

  return (
    <div style={{ marginTop: '30px' }}>
      {schedules.map(schedule => (
        <div key={schedule.id} style={cardStyle}>
          <div style={gridStyle}>
            <div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '20px' }}>{schedule.bus.busName}</h3>
              <p style={{ margin: 0, color: '#777' }}>{schedule.bus.busType}</p>
            </div>
            <div>
              <div style={timeStyle}>{schedule.departureTime}</div>
              <div style={{ color: '#555' }}>{schedule.route.fromCity}</div>
            </div>
            <div>
              <div style={timeStyle}>{schedule.arrivalTime}</div>
              <div style={{ color: '#555' }}>{schedule.route.toCity}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'indianred' }}>
                ₹ {schedule.bus.pricePerSeat}
              </div>
              <button onClick={() => toggleSeatMap(schedule.id)} style={{
                padding: '10px 20px', marginTop: '10px', background: viewingSeatsFor === schedule.id ? '#dc3545' : '#28a745', color: 'white',
                border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px'
              }}>
                {viewingSeatsFor === schedule.id ? 'Hide Seats' : 'View Seats'}
              </button>
            </div>
          </div>

          {/* Conditionally render the SeatMap */}
          {viewingSeatsFor === schedule.id && <SeatMap schedule={schedule} travelDate={travelDate} />}
        </div>
      ))}
    </div>
  );
};

export default ScheduleList;