import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth as useClerkAuth, useUser, useClerk } from '@clerk/react';
import { apiClient, setClerkTokenGetter } from '../services/api';

const AuthContext = createContext({
  user: null,
  loading: false,
  clerkConfigured: false,
  authError: '',
  logout: async () => {},
  refreshUser: async () => {},
  setUser: () => {},
});

function ClerkBackedProvider({ children }) {
  const { isLoaded, isSignedIn, getToken } = useClerkAuth();
  const { user: clerkUser } = useUser();
  const { signOut } = useClerk();
  const [backendUser, setBackendUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    setClerkTokenGetter(isSignedIn ? getToken : null);
  }, [isSignedIn, getToken]);

  const refreshUser = async () => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      setBackendUser(null);
      setAuthError('');
      setLoading(false);
      return;
    }

    setLoading(true);
    setClerkTokenGetter(getToken);
    const res = await apiClient.getMe();
    if (res.ok && res.data?.user) {
      setBackendUser(res.data.user);
      setAuthError('');
    } else {
      // Fallback display only if backend JWKS isn't configured yet; keep college_verified false
      setAuthError(res.error || 'Unable to verify session with backend.');
      setBackendUser(
        clerkUser
          ? {
              user_id: clerkUser.id,
              display_name: clerkUser.firstName || clerkUser.fullName || 'Student',
              college_email: null,
              college_verified: false,
            }
          : null
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    refreshUser();
  }, [isLoaded, isSignedIn, clerkUser?.id]);

  const logout = async () => {
    setClerkTokenGetter(null);
    setBackendUser(null);
    await signOut();
  };

  return (
    <AuthContext.Provider
      value={{
        user: backendUser,
        setUser: setBackendUser,
        loading: !isLoaded || loading,
        clerkConfigured: true,
        authError,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children, clerkConfigured = false }) {
  if (!clerkConfigured) {
    return (
      <AuthContext.Provider
        value={{
          user: null,
          setUser: () => {},
          loading: false,
          clerkConfigured: false,
          authError: 'Clerk publishable key (VITE_CLERK_PUBLISHABLE_KEY) is not configured.',
          logout: async () => {},
          refreshUser: async () => {},
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }
  return <ClerkBackedProvider>{children}</ClerkBackedProvider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
