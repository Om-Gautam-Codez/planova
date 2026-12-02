import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { AppSettings } from '../types';
import { getSettings, saveSettings } from '../utils/storage';
import { useAuth } from './AuthContext';

interface AppContextType {
  selectedMonth: number;
  selectedYear: number;
  setSelectedMonth: (month: number) => void;
  setSelectedYear: (year: number) => void;
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  
  // Default settings fallback
  const defaultSettings: AppSettings = {
    userId: user?.id || 'guest',
    themeColor: '#eab308',
    defaultFontFamily: 'Segoe UI',
    defaultFontSize: 16,
  };

  const [settings, setSettings] = useState<AppSettings>(() => {
    if (user) {
      const saved = getSettings(user.id);
      return saved || { ...defaultSettings, userId: user.id };
    }
    return defaultSettings;
  });

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    if (!user) return;
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    saveSettings(updated);
  };

  useEffect(() => {
    if (user) {
      const saved = getSettings(user.id);
      if (saved) setSettings(saved);
      else setSettings({ ...defaultSettings, userId: user.id });
    } else {
      setSettings(defaultSettings);
    }
  }, [user]);

  return (
    <AppContext.Provider value={{
      selectedMonth, selectedYear, setSelectedMonth, setSelectedYear,
      settings, updateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};