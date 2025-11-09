
import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../api/axios"; 
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const navigate = useNavigate();
  
  useEffect(() => {
    if (user?.token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
      navigate("/");
    } else {
      delete api.defaults.headers.common["Authorization"];
    }
  }, [user]);

 
  const login = async (username, password) => {
    try {
      const res = await api.post("/auth/login", { username, password });

      console.log("res",res)
      const loggedUser = {
        ...res.data.user,
        role:res.data.role,
        token: res.data.token,
      };

      localStorage.setItem("user", JSON.stringify(loggedUser));
      setUser(loggedUser);

      return { success: true };
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.message || "Invalid credentials",
      };
    }
  };


  const signup = async (username, password, role) => {
    try {
      const res = await api.post("/auth/signup", { username, password, role });
      return { success: true };
    } catch (error) {
      console.error("Signup failed:", error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.message || "Signup failed",
      };
    }
  };

  
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
