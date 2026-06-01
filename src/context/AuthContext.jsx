import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 1,
    name: 'Admin User',
    email: 'admin@bazm.inn',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!(localStorage.getItem('admin_token') || sessionStorage.getItem('admin_token'));
  });

  useEffect(() => {
    const token = localStorage.getItem('admin_token') || sessionStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = useCallback((userData, token, rememberMe = false) => {
    setUser(userData);
    if (rememberMe) {
      localStorage.setItem('admin_token', token);
    } else {
      sessionStorage.setItem('admin_token', token);
    }
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('admin_token');
    sessionStorage.removeItem('admin_token');
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
