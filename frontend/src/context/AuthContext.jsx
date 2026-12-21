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
        if (res.status === 401) {
          localStorage.removeItem('token');
          setUser(guestState);
          return;
        }
        if (!res.ok) throw new Error('Token invalid');
        const data = await res.json();
        setUser({
          isAuthenticated: true,
          userInfo: data,
          Message: '',
          isLoading: false,
        });
      } catch {
        console.error('loadUser failed:', err);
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

  const updateUser = async (changes) => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/users/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(changes),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Could not update profile');
    }

    setUser((prev) => ({ ...prev, userInfo: data }));
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
