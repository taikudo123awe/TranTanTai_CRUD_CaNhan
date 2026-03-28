import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'auth_token';
const UNAME_KEY = 'auth_uname';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY));
  const [uname, setUname] = useState(localStorage.getItem(UNAME_KEY));

  const login = (newToken, newUname) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(UNAME_KEY, newUname);
    setToken(newToken);
    setUname(newUname);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(UNAME_KEY);
    setToken(null);
    setUname(null);
  };

  const value = useMemo(
    () => ({
      token,
      uname,
      isAuth: Boolean(token),
      login,
      logout
    }),
    [token, uname]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
