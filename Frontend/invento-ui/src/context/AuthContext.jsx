import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  // example user:
  // { name: "Jaineel", role: "admin" | "viewer" }

  const login = (email, password) => {
    // 🔹 fake login (frontend only)
    setUser({
      name: email,
      role: email.includes("admin") ? "admin" : "viewer",
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
