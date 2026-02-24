import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User { id: string; name: string; email: string; phone: string; location: string; }
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (data: Omit<User, 'id'> & { password: string }) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('restaurant_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, _password: string) => {
    const u: User = { id: Date.now().toString(), name: email.split('@')[0], email, phone: '', location: '' };
    setUser(u);
    localStorage.setItem('restaurant_user', JSON.stringify(u));
  };

  const signup = (data: Omit<User, 'id'> & { password: string }) => {
    const u: User = { id: Date.now().toString(), name: data.name, email: data.email, phone: data.phone, location: data.location };
    setUser(u);
    localStorage.setItem('restaurant_user', JSON.stringify(u));
    // Save to users list
    const users = JSON.parse(localStorage.getItem('restaurant_users') || '[]');
    users.push(u);
    localStorage.setItem('restaurant_users', JSON.stringify(users));
  };

  const logout = () => { setUser(null); localStorage.removeItem('restaurant_user'); };
  const isAdmin = user?.email === 'admin@restaurant.com';

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
