import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { api } from "./api.js";

function expire(current, token) {
  return current.token === token ? { expired: true } : current;
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState({});
  const { user, token, expiresAt, expired } = session;

  useEffect(() => {
    if (!token) return;
    let timer;
    function checkExpiry() {
      const remaining = expiresAt - Date.now();
      if (remaining <= 0) setSession((current) => expire(current, token));
      else timer = setTimeout(checkExpiry, Math.min(remaining, 2147483647));
    }
    timer = setTimeout(
      checkExpiry,
      Math.max(0, Math.min(expiresAt - Date.now(), 2147483647)),
    );
    return () => clearTimeout(timer);
  }, [token, expiresAt]);

  async function login(credentials) {
    const data = await api("/auth/login", {
      method: "POST",
      body: credentials,
    });
    setSession({
      user: data.user,
      token: data.token,
      expiresAt: Date.now() + data.expiresIn * 1000,
    });
  }

  function logout() {
    setSession({});
  }

  function authApi(path, options) {
    return api(path, {
      ...options,
      token,
      onUnauthorized: () => setSession((current) => expire(current, token)),
    });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        login,
        logout,
        authApi,
        expired,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
