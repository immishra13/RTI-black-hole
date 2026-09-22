import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, isFirebaseConfigured } from '../firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { authService } from '../services/authService';
import { initializeLocalStore } from '../services/mockDb';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeLocalStore();
    let unsubscribe = () => {};

    if (isFirebaseConfigured && auth) {
      unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
        setLoading(true);
        if (fbUser) {
          try {
            const profile = await authService.getUserProfile(fbUser.uid);
            const activeUser = profile || {
              uid: fbUser.uid,
              name: fbUser.displayName || fbUser.email.split('@')[0],
              email: fbUser.email,
              role: 'citizen',
              createdAt: new Date().toISOString()
            };
            setUser(activeUser);
            localStorage.setItem('rti_black_hole_current_user', JSON.stringify(activeUser));
          } catch (e) {
            console.warn('Error fetching authenticated profile from Firestore:', e);
            setUser(null);
          }
        } else {
          // No Firebase session — clear user state
          setUser(null);
          localStorage.removeItem('rti_black_hole_current_user');
        }
        setLoading(false);
      });
    } else {
      // Firebase not configured: restore from cache only (e.g. dev without .env)
      const cached = localStorage.getItem('rti_black_hole_current_user');
      if (cached) {
        try { setUser(JSON.parse(cached)); } catch (e) { setUser(null); }
      } else {
        setUser(null);
      }
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const loggedUser = await authService.login(email, password);
      setUser(loggedUser);
      localStorage.setItem('rti_black_hole_current_user', JSON.stringify(loggedUser));
      return loggedUser;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const newUser = await authService.registerCitizen(userData);
      setUser(newUser);
      localStorage.setItem('rti_black_hole_current_user', JSON.stringify(newUser));
      return newUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    localStorage.removeItem('rti_black_hole_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
