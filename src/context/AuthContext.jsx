import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('planora_user');
    const savedToken = localStorage.getItem('planora_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const saveSession = (userData, jwtToken) => {
    localStorage.setItem('planora_user', JSON.stringify(userData));
    localStorage.setItem('planora_token', jwtToken);
    setUser(userData);
    setToken(jwtToken);
  };

  const logout = () => {
    localStorage.removeItem('planora_user');
    localStorage.removeItem('planora_token');
    setUser(null);
    setToken(null);
  };

  const login = async (email, password) => {
    setError(null);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Login failed');
      throw new Error(data.message || 'Login failed');
    }
    saveSession(data.user, data.token);
    return data;
  };

  const register = async (name, email, password) => {
    setError(null);
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Registration failed');
      throw new Error(data.message || 'Registration failed');
    }
    saveSession(data.user, data.token);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
