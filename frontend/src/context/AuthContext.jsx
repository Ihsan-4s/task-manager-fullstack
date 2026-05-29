import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("task_manager_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("task_manager_token");

  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        setUser(response.data.data.user);
        localStorage.setItem("task_manager_user", JSON.stringify(response.data.data.user));
      } catch {
        localStorage.removeItem("task_manager_token");
        localStorage.removeItem("task_manager_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);

  async function login(payload) {
    const response = await api.post("/auth/login", payload);
    const { user: loggedUser, token: authToken } = response.data.data;

    localStorage.setItem("task_manager_token", authToken);
    localStorage.setItem("task_manager_user", JSON.stringify(loggedUser));
    setUser(loggedUser);

    return loggedUser;
  }

  async function register(payload) {
    const response = await api.post("/auth/register", payload);
    const { user: registeredUser, token: authToken } = response.data.data;

    localStorage.setItem("task_manager_token", authToken);
    localStorage.setItem("task_manager_user", JSON.stringify(registeredUser));
    setUser(registeredUser);

    return registeredUser;
  }

  function logout() {
    localStorage.removeItem("task_manager_token");
    localStorage.removeItem("task_manager_user");
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
