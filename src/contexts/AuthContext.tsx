import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/lib/api';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider?: 'github' | 'gitlab';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    // Check if user is authenticated on mount
    authApi.getSession()
      .then((data) => {
        console.log('Session data:', data); // Debug log
        setUser(data.user);
      })
      .catch((error) => {
        console.log('Session error:', error); // Debug log
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const signOut = useCallback(async () => {
    console.log('Starting signout process...');
    setLoading(true);
    
    try {
      // Call the API logout
      console.log('Calling authApi.signOut...');
      await authApi.signOut();
      console.log('AuthApi.signOut completed');
      
      // Clear user state
      setUser(null);
      
      // Clear React Query cache to remove all cached data
      console.log('Clearing React Query cache...');
      queryClient.clear();
      
      // Clear any localStorage/sessionStorage
      console.log('Clearing browser storage...');
      localStorage.clear();
      sessionStorage.clear();
      
      console.log('Signout successful, redirecting to home...');
      
      // Force page reload to clear all state and redirect to login
      window.location.href = '/';
      
    } catch (error) {
      console.error('Logout error:', error);
      
      // Even if API call fails, clear local state
      setUser(null);
      queryClient.clear();
      localStorage.clear();
      sessionStorage.clear();
      
      // Still redirect to clear everything
      window.location.href = '/';
      
    } finally {
      setLoading(false);
    }
  }, [queryClient]);

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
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
