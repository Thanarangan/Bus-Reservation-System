import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Bus, Home, Ticket, User, Search, LogOut } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import HomePage from './components/HomePage';
import SearchBuses from './components/SearchBuses';
import BookTicket from './components/BookTicket';
import MyTickets from './components/MyTickets';
import CancelTicket from './components/CancelTicket';
import './App.css';

function Navigation() {
  const location = useLocation();
  const { isAuthenticated, logout, credentials } = useAuth();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
  };

  if (!isAuthenticated) {
    return null; // Don't show navigation on login page
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <Bus size={28} style={{ marginRight: '8px' }} />
          BusReservation
        </Link>
        <ul className="navbar-nav">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              <Home size={18} style={{ marginRight: '4px' }} />
              Home
            </Link>
          </li>
          <li>
            <Link to="/search" className={`nav-link ${isActive('/search') ? 'active' : ''}`}>
              <Search size={18} style={{ marginRight: '4px' }} />
              Search Buses
            </Link>
          </li>
          <li>
            <Link to="/book" className={`nav-link ${isActive('/book') ? 'active' : ''}`}>
              <Ticket size={18} style={{ marginRight: '4px' }} />
              Book Ticket
            </Link>
          </li>
          <li>
            <Link to="/my-tickets" className={`nav-link ${isActive('/my-tickets') ? 'active' : ''}`}>
              <User size={18} style={{ marginRight: '4px' }} />
              My Tickets
            </Link>
          </li>
          <li>
            <Link to="/cancel" className={`nav-link ${isActive('/cancel') ? 'active' : ''}`}>
              <Ticket size={18} style={{ marginRight: '4px' }} />
              Cancel Ticket
            </Link>
          </li>
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {credentials && (
            <span style={{ color: '#667eea', fontWeight: '600', fontSize: '14px' }}>
              Welcome, {credentials.username}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            <LogOut size={16} style={{ marginRight: '4px' }} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Bus size={32} style={{ marginRight: '8px' }} />
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            } />
            <Route path="/search" element={
              <ProtectedRoute>
                <SearchBuses />
              </ProtectedRoute>
            } />
            <Route path="/book" element={
              <ProtectedRoute>
                <BookTicket />
              </ProtectedRoute>
            } />
            <Route path="/my-tickets" element={
              <ProtectedRoute>
                <MyTickets />
              </ProtectedRoute>
            } />
            <Route path="/cancel" element={
              <ProtectedRoute>
                <CancelTicket />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
