import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Vendor, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  vendor: Vendor | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  register: (data: any) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
  updateVendor: (updatedVendor: Vendor) => void;
  switchDemoRole: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('furnihub_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize or fetch current session
  useEffect(() => {
    async function loadUser() {
      const storedToken = localStorage.getItem('furnihub_token');
      if (storedToken) {
        try {
          const res = await api.getMe();
          if (res.success && res.user) {
            setUser(res.user);
            setVendor(res.vendor || null);
          } else {
            localStorage.removeItem('furnihub_token');
            setToken(null);
          }
        } catch (err) {
          console.error('Session load error', err);
        }
      } else {
        // Auto-initialize demo default as Customer for immediate exploration
        await switchDemoRole('customer');
      }
      setIsLoading(false);
    }
    loadUser();
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      const res = await api.login(email, pass);
      if (res.success && res.token && res.user) {
        localStorage.setItem('furnihub_token', res.token);
        setToken(res.token);
        setUser(res.user);
        setVendor(res.vendor || null);
        return { success: true };
      }
      return { success: false, message: res.message || 'Login failed' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Login error' };
    }
  };

  const register = async (data: any) => {
    try {
      const res = await api.register(data);
      if (res.success && res.token && res.user) {
        localStorage.setItem('furnihub_token', res.token);
        setToken(res.token);
        setUser(res.user);
        return { success: true };
      }
      return { success: false, message: res.message || 'Registration failed' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Registration error' };
    }
  };

  const logout = () => {
    localStorage.removeItem('furnihub_token');
    setToken(null);
    setUser(null);
    setVendor(null);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const updateVendor = (updatedVendor: Vendor) => {
    setVendor(updatedVendor);
  };

  // Fast switch demo accounts for instant evaluation
  const switchDemoRole = async (role: UserRole) => {
    setIsLoading(true);
    let email = 'customer@gmail.com';
    let pass = 'customer123';

    if (role === 'admin') {
      email = 'admin@furnihub.com';
      pass = 'admin123';
    } else if (role === 'vendor') {
      email = 'vendor@nordictimber.com';
      pass = 'vendor123';
    }

    try {
      const res = await api.login(email, pass);
      if (res.success && res.token && res.user) {
        localStorage.setItem('furnihub_token', res.token);
        setToken(res.token);
        setUser(res.user);
        setVendor(res.vendor || null);
      }
    } catch (e) {
      console.error('Demo switch error', e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        vendor,
        token,
        isLoading,
        login,
        register,
        logout,
        updateUser,
        updateVendor,
        switchDemoRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
