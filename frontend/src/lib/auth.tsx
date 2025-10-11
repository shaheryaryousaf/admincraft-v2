"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiService, LoginRequest, LoginResponse } from '@/lib/api';

// Auth Context Types
interface AuthContextType {
  user: LoginResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
  clearAuth: () => void;
}

// Auth Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider Props
interface AuthProviderProps {
  children: ReactNode;
}

// ============================
// Auth Provider Component
// React context provider for managing authentication state across the application
// ============================
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<LoginResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();

  // ============================
  // Initialize Authentication State
  // Load user authentication data from localStorage on component mount
  // ============================
  useEffect(() => {
    const initializeAuth = () => {
      // Only run on client side
      if (typeof window === 'undefined') {
        setIsLoading(false);
        return;
      }
      
      const token = apiService.getToken();
      const userData = apiService.getUserData();
      
      if (token && userData) {
        setUser(userData);
      }
      
      setIsLoading(false);
      setIsInitialized(true);
    };

    initializeAuth();
  }, []);

  // ============================
  // User Login
  // Authenticate user and store session data in localStorage
  // ============================
  const login = async (credentials: LoginRequest) => {
    try {
      setIsLoading(true);
      const response = await apiService.login(credentials);
      
      // Store token and user data
      apiService.setToken(response.token);
      apiService.setUserData(response);
      setUser(response);
      
    } catch (error) {
      // Clear any existing auth data on error
      apiService.clearAuthData();
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ============================
  // User Logout
  // Clear authentication data and redirect to login page
  // ============================
  const logout = () => {
    apiService.clearAuthData();
    setUser(null);
    router.push('/login');
  };

  // ============================
  // Clear Authentication Data
  // Remove all stored authentication data for error handling
  // ============================
  const clearAuth = () => {
    apiService.clearAuthData();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    isInitialized,
    login,
    logout,
    clearAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ============================
// Use Authentication Hook
// Custom hook to access authentication context and state
// ============================
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// ============================
// Higher-Order Component for Protected Routes
// Wraps components to require authentication and handle redirects
// ============================
export function withAuth<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AuthenticatedComponent(props: P) {
    const { isAuthenticated, isLoading, isInitialized } = useAuth();
    const router = useRouter();

    useEffect(() => {
      // Only redirect after client-side initialization
      if (isInitialized && !isAuthenticated) {
        router.push('/login');
      }
    }, [isAuthenticated, isInitialized, router]);

    // Show loading during SSR and initial client-side hydration
    if (isLoading || !isInitialized) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      );
    }

    // Don't render anything if not authenticated (will redirect)
    if (!isAuthenticated) {
      return null;
    }

    return <Component {...props} />;
  };
}
