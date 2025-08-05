import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Bus, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const SearchBuses = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { getAuthHeaders } = useAuth();
  const [buses, setBuses] = useState([]);
  const [searchData, setSearchData] = useState({
    from_place: '',
    to_place: ''
  });
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    // If we have data from navigation, use it
    if (location.state?.buses) {
      setBuses(location.state.buses);
      setSearchData(location.state.searchData);
    }
  }, [location.state]);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchData.from_place || !searchData.to_place) {
      toast.error('Please fill in both departure and destination');
      return;
    }

    setSearchLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/home/search', searchData, {
        headers: getAuthHeaders()
      });
      
      if (response.data && response.data.length > 0) {
        setBuses(response.data);
        toast.success(`Found ${response.data.length} buses available!`);
      } else {
        setBuses([]);
        toast.error('No buses found for this route');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Error searching for buses. Please try again.');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookTicket = (bus) => {
    navigate('/book', { state: { selectedBus: bus } });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          <Search size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Search Buses
        </h2>
        
        <form onSubmit={handleSearch}>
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
                placeholder="Enter departure city"
                value={searchData.from_place}
                onChange={handleInputChange}
                required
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
                placeholder="Enter destination city"
                value={searchData.to_place}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          
          <div className="button-group">
            <button type="submit" className="btn" disabled={searchLoading}>
              {searchLoading ? (
                <>
                  <Search size={18} style={{ marginRight: '8px' }} />
                  Searching...
                </>
              ) : (
                <>
                  <Search size={18} style={{ marginRight: '8px' }} />
                  Search Buses
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {loading && (
        <div className="loading">
          <Search size={24} style={{ marginRight: '8px' }} />
          Loading buses...
        </div>
      )}

      {!loading && buses.length === 0 && searchData.from_place && searchData.to_place && (
        <div className="empty-state">
          <Bus size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <h3>No Buses Found</h3>
          <p>Sorry, no buses are available for the selected route.</p>
        </div>
      )}

      {buses.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: '#333' }}>
            Available Buses ({buses.length})
          </h3>
          
          {buses.map((bus) => (
            <div key={bus.id} className="bus-card">
              <div className="bus-header">
                <div className="bus-name">{bus.bus_name}</div>
                <div className="bus-id">Bus #{bus.id}</div>
              </div>
              
              <div className="bus-details">
                <div className="bus-detail">
                  <MapPin size={16} color="#667eea" />
                  <span>From:</span> {bus.from_place}
                </div>
                <div className="bus-detail">
                  <MapPin size={16} color="#667eea" />
                  <span>To:</span> {bus.to_place}
                </div>
                <div className="bus-detail">
                  <Users size={16} color="#667eea" />
                  <span>Capacity:</span> {bus.capacity} seats
                </div>
                <div className="bus-detail">
                  <Calendar size={16} color="#667eea" />
                  <span>Date:</span> {formatDate(bus.date)}
                </div>
              </div>
              
              <div className="button-group" style={{ justifyContent: 'flex-end' }}>
                <button
                  className="btn"
                  onClick={() => handleBookTicket(bus)}
                >
                  <Calendar size={16} style={{ marginRight: '4px' }} />
                  Book Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBuses; 