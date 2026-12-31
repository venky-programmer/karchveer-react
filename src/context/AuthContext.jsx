import { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  authAPI,
  getStoredToken,
  setStoredToken,
  removeStoredToken,
} from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(getStoredToken());
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getStoredToken()));
  const [loading, setLoading] = useState(true);

  // Verify and fetch current user profile on load
  const loadUser = useCallback(async () => {
    const currentToken = getStoredToken();
    if (!currentToken) {
      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    try {
      const res = await authAPI.getMe();
      if (res.data.success && res.data.data) {
        setUser(res.data.data);
        setIsAuthenticated(true);
        setToken(currentToken);
      } else {
        throw new Error("Failed to load user");
      }
    } catch (err) {
      console.error("Auth check failed:", err.message);
      removeStoredToken();
      setUser(null);
      setToken(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // Login handler
  const login = async (email, password, rememberMe = false) => {
    const res = await authAPI.login({ email, password, rememberMe });
    if (res.data.success) {
      const { token: receivedToken, user: receivedUser } = res.data;
      setStoredToken(receivedToken, rememberMe);
      setToken(receivedToken);
      setUser(receivedUser);
      setIsAuthenticated(true);
      return res.data;
    }
    throw new Error(res.data.message || "Login failed");
  };

  // Register handler
  const register = async (name, email, password) => {
    const res = await authAPI.register({ name, email, password });
    if (res.data.success) {
      const { token: receivedToken, user: receivedUser } = res.data;
      setStoredToken(receivedToken, false);
      setToken(receivedToken);
      setUser(receivedUser);
      setIsAuthenticated(true);
      return res.data;
    }
    throw new Error(res.data.message || "Registration failed");
  };

  // Logout handler
  const logout = () => {
    removeStoredToken();
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  // Update user in state
  const updateUser = (newUserData) => {
    setUser((prev) => ({ ...prev, ...newUserData }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        updateUser,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

