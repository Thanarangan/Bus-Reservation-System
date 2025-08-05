import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in on app start
    const storedCredentials = localStorage.getItem('authCredentials');
    if (storedCredentials) {
      try {
        const parsedCredentials = JSON.parse(storedCredentials);
        setCredentials(parsedCredentials);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing stored credentials:', error);
        localStorage.removeItem('authCredentials');
      }
    }
    setLoading(false);
  }, []);

  const login = (userCredentials) => {
    setCredentials(userCredentials);
    setIsAuthenticated(true);
    localStorage.setItem('authCredentials', JSON.stringify(userCredentials));
  };

  const logout = () => {
    setCredentials(null);
    setIsAuthenticated(false);
    localStorage.removeItem('authCredentials');
  };

  const getAuthHeaders = () => {
    if (!credentials) return {};
    return {
      'Authorization': 'Basic ' + btoa(`${credentials.username}:${credentials.password}`),
      'Content-Type': 'application/json'
    };
  };

  const value = {
    isAuthenticated,
    credentials,
    login,
    logout,
    getAuthHeaders,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 