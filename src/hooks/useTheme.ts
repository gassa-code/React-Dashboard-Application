import React, { useState, useEffect, useContext, createContext } from 'react';
import type { ThemeContextType } from '../types';
import { saveThemeToStorage, loadThemeFromStorage } from '../utils/storage';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const savedTheme = loadThemeFromStorage();
    setIsDark(savedTheme);
    updateDocumentTheme(savedTheme);
  }, []);

  const updateDocumentTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    updateDocumentTheme(newTheme);
    saveThemeToStorage(newTheme);
  };

  return React.createElement(
    ThemeContext.Provider,
    { value: { isDark, toggleTheme } },
    children
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
