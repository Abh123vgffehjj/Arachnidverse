// client/src/context/AuthContext.jsx
// Provides global authentication state (current user, token) and exposes
// login/register/logout/update helpers to the rest of the app.

import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, if a token exists, fetch the current profile
  useEffect(() => {
    const token = localStorage.getItem('arachnid_token');
    if (!token) {
      setLoading(false);
      return;
    }

    authService
      .getProfile()
      .then((profile) => setUser(profile))
      .catch(() => {
        localStorage.removeItem('arachnid_token');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const data = await authService.loginUser(credentials);
    localStorage.setItem('arachnid_token', data.token);
    setUser(data);
    toast.success(`Welcome back, ${data.name}! 🕸️`);
    return data;
  };

  const register = async (formData) => {
    const data = await authService.registerUser(formData);
    localStorage.setItem('arachnid_token', data.token);
    setUser(data);
    toast.success(`Welcome to ArachnidVerse, ${data.name}!`);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('arachnid_token');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const refreshProfile = async () => {
    const profile = await authService.getProfile();
    setUser((prev) => ({ ...prev, ...profile }));
    return profile;
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, register, logout, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
