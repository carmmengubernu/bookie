import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const guestState = {
  isAuthenticated: false,
  userInfo: null,
  Message: '',
  isLoading: false,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState({ ...guestState, isLoading: true });

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem('token');
      if (!token) {
        setUser(guestState);
        return;
      }
      try {
        const res = await fetch('/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Token invalid');
        const data = await res.json();
        setUser({
          isAuthenticated: true,
          userInfo: data,
          Message: '',
          isLoading: false,
        });
      } catch {
        localStorage.removeItem('token');
        setUser(guestState);
      }
    }
    loadUser();
  }, []);

  const login = (token, userInfo) => {
    localStorage.setItem('token', token);
    setUser({ isAuthenticated: true, userInfo, Message: '', isLoading: false });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(guestState);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
