import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { AuthContext } from './auth-context';

// Keeps the logged-in user in one place so the header, pages and cards can all read it.
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until /auth/me has answered

  useEffect(() => {
    let cancelled = false;
    api.get('/auth/me')
      .then((data) => { if (!cancelled) setUser(data.user); })
      .catch(() => { if (!cancelled) setUser(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const register = useCallback(async (fields) => {
    const data = await api.post('/auth/register', fields);
    setUser(data.user);
  }, []);

  const login = useCallback(async (fields) => {
    const data = await api.post('/auth/login', fields);
    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    await api.post('/auth/logout');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, register, login, logout }),
    [user, loading, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
