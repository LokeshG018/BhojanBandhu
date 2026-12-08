import { useMemo, useState } from "react";
import { authService } from "../services/authService";
import { AuthContext } from "./contexts";

function readStoredUser() {
  try {
    const saved = localStorage.getItem("smart_dabbawala_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("smart_dabbawala_user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  // ==========================
  // LOGIN
  // ==========================
  const login = async (credentials) => {

    const response = await authService.login(credentials);

    const { accessToken, refreshToken, user } = response.data;

    localStorage.setItem(
      "smart_dabbawala_token",
      accessToken
    );

    localStorage.setItem(
      "smart_dabbawala_refresh_token",
      refreshToken
    );

    localStorage.setItem(
      "smart_dabbawala_user",
      JSON.stringify(user)
    );

    setUser(user);

    return user;
  };

  // ==========================
  // REGISTER
  // ==========================
  const register = async (data) => {

    const response = await authService.register(data);

    return response.data;
  };

  // ==========================
  // LOGOUT
  // ==========================
  const logout = async () => {

    const refreshToken = localStorage.getItem(
      "smart_dabbawala_refresh_token"
    );

    try {

      if (refreshToken) {
        await authService.logout(refreshToken);
      }

    } catch (e) {
      console.log(e);
    }

    localStorage.removeItem("smart_dabbawala_token");
    localStorage.removeItem("smart_dabbawala_refresh_token");
    localStorage.removeItem("smart_dabbawala_user");

    setUser(null);
  };

  const value = useMemo(() => ({

    user,

    isAuthenticated: Boolean(user),

    login,

    register,

    logout,

  }), [user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}