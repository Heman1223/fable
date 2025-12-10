import { createContext, useContext, useState, useEffect } from "react";
import { profileAPI } from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on refresh, then fetch fresh data
  useEffect(() => {
    const initUser = async () => {
      if (token) {
        // First, load cached user for instant UI
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        // Then fetch fresh data from server
        await refreshUser();
      }
      setLoading(false);
    };
    initUser();
  }, [token]);

  // Refresh user data from API
  const refreshUser = async () => {
    try {
      const response = await profileAPI.getMe();
      const freshUser = response.data;
      setUser(freshUser);
      localStorage.setItem("user", JSON.stringify(freshUser));
      return freshUser;
    } catch (error) {
      console.error("Failed to refresh user:", error);
      return null;
    }
  };

  // LOGIN FUNCTION
  const login = async (email, password) => {
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");

      setToken(data.token);
      localStorage.setItem("token", data.token);

      // Fetch complete user profile
      await refreshUser();

      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // SIGNUP FUNCTION
  const signup = async (name, email, password) => {
    try {
      const res = await fetch("http://localhost:5000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Signup failed");

      setToken(data.token);
      localStorage.setItem("token", data.token);

      // Fetch complete user profile
      await refreshUser();

      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
