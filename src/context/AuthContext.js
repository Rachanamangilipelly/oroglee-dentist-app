import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchMe } from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('oroglee_token');
    if (token) {
      fetchMe()
        .then((res) => setAdmin(res.data.user))
        .catch(() => localStorage.removeItem('oroglee_token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (token, user) => {
    localStorage.setItem('oroglee_token', token);
    setAdmin(user);
  };

  const logout = () => {
    localStorage.removeItem('oroglee_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
