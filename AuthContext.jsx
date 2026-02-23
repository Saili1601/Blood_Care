// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // ⬇️ Load user from localStorage only once (on first render)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("bloodcare_user");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error("Failed to parse saved user", e);
      return null;
    }
  });

  const [initializing, setInitializing] = useState(false);
  // (we actually don't *need* an async init now, but keep it if you want)

  // When user changes, save to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("bloodcare_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("bloodcare_user");
    }
  }, [user]);

  const login = (userData) => {
    // You can shape this however you want
    // Just make sure it has id, name, city, bloodGroup etc. if you use them
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bloodcare_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, initializing }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
