import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, User, MapPin, Bus, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const BookTicket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { getAuthHeaders } = useAuth();
  const [selectedBus, setSelectedBus] = useState(null);
  const [bookingData, setBookingData] = useState({
    user_name: '',
    b_id: '',
    from_place: '',
    to_place: '',
    seat: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If we have a selected bus from navigation, use it
    if (location.state?.selectedBus) {
      const bus = location.state.selectedBus;
      setSelectedBus(bus);
      setBookingData({
        ...bookingData,
        b_id: bus.id,
        from_place: bus.from_place,
        to_place: bus.to_place
      });
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!bookingData.user_name || !bookingData.b_id || !bookingData.seat) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (bookingData.seat < 1 || bookingData.seat > selectedBus?.capacity) {
      toast.error(`Please select a valid seat number (1-${selectedBus?.capacity})`);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/home/book', bookingData, {
        headers: getAuthHeaders()
      });
      
      if (response.data) {
        toast.success('Ticket booked successfully!');
        // Show booking confirmation
        alert(response.data);
        navigate('/my-tickets');
      }
    } catch (error) {
      console.error('Booking error:', error);
      if (error.response?.data) {
        toast.error(error.response.data);
      } else {
        toast.error('Error booking ticket. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearchBus = () => {
    navigate('/search');
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          <Calendar size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Book Ticket
        </h2>

        {!selectedBus ? (
          <div className="empty-state">
            <Bus size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <h3>No Bus Selected</h3>
            <p>Please search and select a bus to book your ticket.</p>
            <div className="button-group">
              <button className="btn" onClick={handleSearchBus}>
                <Bus size={16} style={{ marginRight: '4px' }} />
                Search Buses
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Selected Bus Information */}
            <div className="bus-card" style={{ marginBottom: '30px' }}>
              <div className="bus-header">
                <div className="bus-name">{selectedBus.bus_name}</div>
                <div className="bus-id">Bus #{selectedBus.id}</div>
              </div>
              
              <div className="bus-details">
                <div className="bus-detail">
                  <MapPin size={16} color="#667eea" />
                  <span>From:</span> {selectedBus.from_place}
                </div>
                <div className="bus-detail">
                  <MapPin size={16} color="#667eea" />
                  <span>To:</span> {selectedBus.to_place}
                </div>
                <div className="bus-detail">
                  <Bus size={16} color="#667eea" />
                  <span>Capacity:</span> {selectedBus.capacity} seats
                </div>
                <div className="bus-detail">
                  <Calendar size={16} color="#667eea" />
                  <span>Date:</span> {selectedBus.date ? new Date(selectedBus.date).toLocaleDateString() : 'Not specified'}
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="user_name">
                    <User size={16} style={{ marginRight: '4px' }} />
                    Passenger Name *
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={bookingData.user_name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="seat">
                    <CreditCard size={16} style={{ marginRight: '4px' }} />
                    Seat Number *
                  </label>
                  <input
                    type="number"
                    id="seat"
                    name="seat"
                    className="form-control"
                    placeholder={`1-${selectedBus.capacity}`}
                    min="1"
                    max={selectedBus.capacity}
                    value={bookingData.seat}
                    onChange={handleInputChange}
                    required
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>
                    Available seats: 1-{selectedBus.capacity}
                  </small>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="from_place">
                    <MapPin size={16} style={{ marginRight: '4px' }} />
                    From
                  </label>
                  <input
                    type="text"
                    id="from_place"
                    name="from_place"
                    className="form-control"
                    value={bookingData.from_place}
                    onChange={handleInputChange}
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="to_place">
                    <MapPin size={16} style={{ marginRight: '4px' }} />
                    To
                  </label>
                  <input
                    type="text"
                    id="to_place"
                    name="to_place"
                    className="form-control"
                    value={bookingData.to_place}
                    onChange={handleInputChange}
                    readOnly
                  />
                </div>
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/search')}
                >
                  Back to Search
                </button>
                <button
                  type="submit"
                  className="btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Calendar size={16} style={{ marginRight: '4px' }} />
                      Booking...
                    </>
                  ) : (
                    <>
                      <Calendar size={16} style={{ marginRight: '4px' }} />
                      Book Ticket
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookTicket; 