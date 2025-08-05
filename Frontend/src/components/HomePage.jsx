import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { getAuthHeaders } = useAuth();
  const [searchData, setSearchData] = useState({
    from_place: '',
    to_place: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchData.from_place || !searchData.to_place) {
      toast.error('Please fill in both departure and destination');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/home/search', searchData, {
        headers: getAuthHeaders()
      });
      
      if (response.data && response.data.length > 0) {
        toast.success(`Found ${response.data.length} buses available!`);
        // Navigate to search results with data
        navigate('/search', { state: { buses: response.data, searchData } });
      } else {
        toast.error('No buses found for this route');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Error searching for buses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Find Your Perfect Bus Journey</h1>
          <p>Search, book, and travel with ease across the country</p>
          
          <div className="search-form">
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
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? (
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
        </div>
      </section>

      <section className="container" style={{ paddingTop: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Search size={48} color="#667eea" />
            </div>
            <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>
              Search Buses
            </h3>
            <p style={{ textAlign: 'center', color: '#666', lineHeight: '1.6' }}>
              Find available buses between your desired locations with real-time availability.
            </p>
          </div>

          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Calendar size={48} color="#667eea" />
            </div>
            <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>
              Book Tickets
            </h3>
            <p style={{ textAlign: 'center', color: '#666', lineHeight: '1.6' }}>
              Reserve your seat instantly with our secure booking system.
            </p>
          </div>

          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Users size={48} color="#667eea" />
            </div>
            <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>
              Manage Tickets
            </h3>
            <p style={{ textAlign: 'center', color: '#666', lineHeight: '1.6' }}>
              View, retrieve, and cancel your tickets anytime, anywhere.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 