import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';
import { 
  getSession, setSession, clearSession, 
  getUsers, saveUsers 
} from '../utils/storage';
import { validatePhone, validatePassword } from '../utils/validators';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; message: string }>;
  login: (name: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  deleteAccount: (password: string) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loggedUser = getSession();
    if (loggedUser) {
      const users = getUsers();
      const existing = users.find(u => u.name === loggedUser.name);
      if (existing) setUser(existing);
      else clearSession();
    }
    setLoading(false);
  }, []);

  const signup = async (name: string, email: string, phone: string, password: string) => {
    if (!name.trim()) return { success: false, message: 'Name is required.' };
    if (!email.includes('@')) return { success: false, message: 'Invalid email format.' };
    if (!validatePhone(phone)) return { success: false, message: 'Phone must be +91 followed by 10 digits.' };
    if (!validatePassword(password)) return { success: false, message: 'Password must be at least 8 characters.' };

    const users = getUsers();
    if (users.find(u => u.name.toLowerCase() === name.toLowerCase())) {
      return { success: false, message: 'Username already taken!' };
    }

    const newUser: User = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase(),
      phone: phone.trim(),
      password: password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    setUser(newUser);
    return { success: true, message: 'Account created!' };
  };

  const login = async (name: string, password: string) => {
    const users = getUsers();
    const existingUser = users.find(u => u.name.toLowerCase() === name.toLowerCase());
    
    if (!existingUser) {
      return { success: false, message: 'User not found.' };
    }
    if (existingUser.password !== password) {
      return { success: false, message: 'Incorrect password.' };
    }
    setSession(existingUser);
    setUser(existingUser);
    return { success: true, message: 'Login successful!' };
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  const deleteAccount = async (password: string) => {
    if (!user) return { success: false, message: 'No user logged in.' };
    if (user.password !== password) {
      return { success: false, message: 'Incorrect password.' };
    }
    let users = getUsers();
    users = users.filter(u => u.id !== user.id);
    saveUsers(users);
    clearSession();
    setUser(null);
    return { success: true, message: 'Account deleted.' };
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};