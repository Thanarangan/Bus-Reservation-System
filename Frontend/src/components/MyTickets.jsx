import React, { useState } from 'react';
import { User, Ticket, MapPin, Bus, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyTickets = () => {
  const { getAuthHeaders } = useAuth();
  const [ticketData, setTicketData] = useState({
    u_id: ''
  });
  const [ticketInfo, setTicketInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setTicketData({
      ...ticketData,
      [e.target.name]: e.target.value
    });
  };

  const handleRetrieveTicket = async (e) => {
    e.preventDefault();
    
    if (!ticketData.u_id) {
      toast.error('Please enter your User ID');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/home/retrive', ticketData, {
        headers: getAuthHeaders()
      });
      
      if (response.data) {
        setTicketInfo(response.data);
        toast.success('Ticket retrieved successfully!');
      }
    } catch (error) {
      console.error('Retrieve error:', error);
      if (error.response?.data) {
        toast.error(error.response.data);
      } else {
        toast.error('Error retrieving ticket. Please check your User ID.');
      }
      setTicketInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const clearTicket = () => {
    setTicketInfo(null);
    setTicketData({ u_id: '' });
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          <Ticket size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          My Tickets
        </h2>

        <form onSubmit={handleRetrieveTicket}>
          <div className="form-group">
            <label htmlFor="u_id">
              <User size={16} style={{ marginRight: '4px' }} />
              User ID *
            </label>
            <input
              type="number"
              id="u_id"
              name="u_id"
              className="form-control"
              placeholder="Enter your User ID"
              value={ticketData.u_id}
              onChange={handleInputChange}
              required
            />
            <small style={{ color: '#666', fontSize: '12px' }}>
              Enter the User ID you received when you booked your ticket
            </small>
          </div>

          <div className="button-group">
            <button
              type="submit"
              className="btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Ticket size={16} style={{ marginRight: '4px' }} />
                  Retrieving...
                </>
              ) : (
                <>
                  <Ticket size={16} style={{ marginRight: '4px' }} />
                  Retrieve Ticket
                </>
              )}
            </button>
            {ticketInfo && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={clearTicket}
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {ticketInfo && (
          <div className="ticket-info">
            <h3>
              <Ticket size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Your Ticket Information
            </h3>
            <div style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
              {ticketInfo}
            </div>
          </div>
        )}

        {!ticketInfo && !loading && (
          <div className="empty-state" style={{ marginTop: '40px' }}>
            <Ticket size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <h3>No Ticket Retrieved</h3>
            <p>Enter your User ID above to view your ticket information.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTickets; 