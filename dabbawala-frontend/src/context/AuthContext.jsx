import { createContext, useMemo, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("smart_dabbawala_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = ({ token, user: nextUser }) => {
    if (token) localStorage.setItem("smart_dabbawala_token", token);
    if (nextUser) localStorage.setItem("smart_dabbawala_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("smart_dabbawala_token");
    localStorage.removeItem("smart_dabbawala_user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
