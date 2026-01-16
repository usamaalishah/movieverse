import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Start with true to check auth on mount
  const [error, setError] = useState(null);

  // Load user from localStorage on mount and verify token
  useEffect(() => {
    const savedUser = localStorage.getItem("movieverse_user");
    const savedToken = localStorage.getItem("auth_token");
    
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        
        // Verify token is still valid by calling /me endpoint
        authAPI.me()
          .then((response) => {
            // Token is valid, update user data
            setUser(response.data.user || parsedUser);
            setLoading(false);
          })
          .catch(() => {
            // Token is invalid, clear everything
            setUser(null);
            localStorage.removeItem('auth_token');
            localStorage.removeItem('movieverse_user');
            setLoading(false);
          });
      } catch (err) {
        // Invalid user data in localStorage
        localStorage.removeItem('auth_token');
        localStorage.removeItem('movieverse_user');
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  // Signup
  const signup = async (name, email, password, password_confirmation) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.signup(name, email, password, password_confirmation);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Signup failed';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.login(email, password);
      const { user, token } = response.data;

      setUser(user);
      localStorage.setItem('auth_token', token);
      localStorage.setItem('movieverse_user', JSON.stringify(user));

      return { success: true, data: { user, token } };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setLoading(true);
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('movieverse_user');
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
