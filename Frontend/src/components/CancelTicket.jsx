import React, { useState } from 'react';
import { X, User, MapPin, Bus, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CancelTicket = () => {
  const { getAuthHeaders } = useAuth();
  const [cancelData, setCancelData] = useState({
    u_id: '',
    user_name: '',
    b_id: '',
    from_place: '',
    to_place: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setCancelData({
      ...cancelData,
      [e.target.name]: e.target.value
    });
  };

  const handleCancelTicket = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!cancelData.u_id || !cancelData.user_name || !cancelData.b_id || !cancelData.from_place || !cancelData.to_place) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Confirm cancellation
    const confirmed = window.confirm(
      `Are you sure you want to cancel your ticket?\n\n` +
      `User: ${cancelData.user_name}\n` +
      `Bus ID: ${cancelData.b_id}\n` +
      `Route: ${cancelData.from_place} → ${cancelData.to_place}`
    );

    if (!confirmed) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/home/cancel', cancelData, {
        headers: getAuthHeaders()
      });
      
      if (response.data) {
        toast.success('Ticket cancelled successfully!');
        alert(response.data);
        // Clear form after successful cancellation
        setCancelData({
          u_id: '',
          user_name: '',
          b_id: '',
          from_place: '',
          to_place: ''
        });
      }
    } catch (error) {
      console.error('Cancel error:', error);
      if (error.response?.data) {
        toast.error(error.response.data);
      } else {
        toast.error('Error cancelling ticket. Please check your details.');
      }
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setCancelData({
      u_id: '',
      user_name: '',
      b_id: '',
      from_place: '',
      to_place: ''
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          <X size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Cancel Ticket
        </h2>

        <div style={{ 
          background: '#fff3cd', 
          border: '1px solid #ffeaa7', 
          borderRadius: '8px', 
          padding: '15px', 
          marginBottom: '30px',
          color: '#856404'
        }}>
          <strong>⚠️ Important:</strong> Please ensure you have all the correct ticket details before cancelling. 
          Cancellation cannot be undone.
        </div>

        <form onSubmit={handleCancelTicket}>
          <div className="form-grid-2">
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
                value={cancelData.u_id}
                onChange={handleInputChange}
                required
              />
            </div>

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
                placeholder="Enter passenger name"
                value={cancelData.user_name}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="b_id">
                <Bus size={16} style={{ marginRight: '4px' }} />
                Bus ID *
              </label>
              <input
                type="number"
                id="b_id"
                name="b_id"
                className="form-control"
                placeholder="Enter Bus ID"
                value={cancelData.b_id}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="from_place">
                <MapPin size={16} style={{ marginRight: '4px' }} />
                From Place *
              </label>
              <input
                type="text"
                id="from_place"
                name="from_place"
                className="form-control"
                placeholder="Enter departure city"
                value={cancelData.from_place}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-1">
            <div className="form-group">
              <label htmlFor="to_place">
                <MapPin size={16} style={{ marginRight: '4px' }} />
                To Place *
              </label>
              <input
                type="text"
                id="to_place"
                name="to_place"
                className="form-control"
                placeholder="Enter destination city"
                value={cancelData.to_place}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="button-group">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearForm}
            >
              Clear Form
            </button>
            <button
              type="submit"
              className="btn btn-danger"
              disabled={loading}
            >
              {loading ? (
                <>
                  <X size={16} style={{ marginRight: '4px' }} />
                  Cancelling...
                </>
              ) : (
                <>
                  <X size={16} style={{ marginRight: '4px' }} />
                  Cancel Ticket
                </>
              )}
            </button>
          </div>
        </form>

        <div style={{ 
          background: '#f8f9fa', 
          border: '1px solid #e9ecef', 
          borderRadius: '8px', 
          padding: '20px', 
          marginTop: '30px'
        }}>
          <h4 style={{ color: '#495057', marginBottom: '15px' }}>
            <CreditCard size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Need Help?
          </h4>
          <p style={{ color: '#6c757d', lineHeight: '1.6', marginBottom: '10px' }}>
            If you need to find your ticket details, you can:
          </p>
          <ul style={{ color: '#6c757d', lineHeight: '1.6', paddingLeft: '20px' }}>
            <li>Use the "My Tickets" page to retrieve your ticket information</li>
            <li>Check your booking confirmation email</li>
            <li>Contact customer support if you're having trouble</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CancelTicket; 