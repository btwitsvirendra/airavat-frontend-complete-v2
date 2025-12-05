'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '../types';
import { apiClient, setAuthToken, removeAuthToken } from '../api/client';
import { useStore } from '../store';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const { user, setUser } = useStore();

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        const savedUser = localStorage.getItem('auth_user');

        if (token && savedUser) {
          const parsedUser = JSON.parse(savedUser);
          // Convert date strings back to Date objects
          parsedUser.createdAt = new Date(parsedUser.createdAt);
          parsedUser.updatedAt = new Date(parsedUser.updatedAt);
          if (parsedUser.lastLogin) {
            parsedUser.lastLogin = new Date(parsedUser.lastLogin);
          }
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        // Clear invalid data
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [setUser]);

  const login = async (email: string, password: string) => {
    try {
      const response = await apiClient.auth.login(email, password);

      if (response.success && response.data) {
        const userData: User = transformUserData(response.data.user);
        
        // Persist to localStorage
        localStorage.setItem('auth_user', JSON.stringify(userData));
        
        setUser(userData);
        return { success: true };
      }

      return { success: false, error: response.error || 'Login failed' };
    } catch (error: any) {
      console.error('Login error:', error);
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await apiClient.auth.register(data);

      if (response.success) {
        // Auto-login after successful registration
        return await login(data.email, data.password);
      }

      return { success: false, error: response.error || 'Registration failed' };
    } catch (error: any) {
      console.error('Registration error:', error);
      return { success: false, error: error.message || 'Registration failed' };
    }
  };

  const logout = () => {
    apiClient.auth.logout();
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  const refreshUser = async () => {
    // TODO: Implement user refresh from backend
    // This would fetch the latest user data from the backend
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Helper function to transform backend user data to frontend User type
function transformUserData(backendUser: any): User {
  return {
    id: backendUser.user_id,
    email: backendUser.email,
    full_name: backendUser.full_name,
    name: backendUser.full_name,
    phone: backendUser.phone,
    role: backendUser.role || 'buyer',
    status: backendUser.status || 'active',
    is_verified: backendUser.is_verified || false,
    email_verified: backendUser.email_verified || false,
    createdAt: new Date(backendUser.created_at),
    updatedAt: new Date(backendUser.updated_at),
    lastLogin: backendUser.last_login ? new Date(backendUser.last_login) : undefined,
    // Hybrid user roles
    roles: backendUser.roles || ['buyer', 'seller'],
    supplierStatus: backendUser.supplier_status || 'active',
    defaultView: backendUser.default_view || 'buyer',
  };
}

// HOC for protected routes
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  redirectTo: string = '/login'
) {
  return function ProtectedRoute(props: P) {
    const { isAuthenticated, isLoading } = useAuth();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    useEffect(() => {
      if (mounted && !isLoading && !isAuthenticated) {
        window.location.href = redirectTo;
      }
    }, [mounted, isLoading, isAuthenticated]);

    if (!mounted || isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3373FF]"></div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return null;
    }

    return <Component {...props} />;
  };
}
