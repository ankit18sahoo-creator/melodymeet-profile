import React, { createContext, useContext, useState } from 'react';

type ThemeType = 'light' | 'dark';

const lightTheme = {
  bg: '#ffffff',
  text: '#000000',
  card: '#f2f2f2',
  subText: '#6b7280',
};

const darkTheme = {
  bg: '#0b0f1a',
  text: '#ffffff',
  card: '#151a2e',
  subText: '#9ca3af',
};

type ThemeContextType = {
  theme: typeof lightTheme;
  mode: ThemeType;
  setThemeMode: (mode: ThemeType) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: any) => {
  const [mode, setMode] = useState<ThemeType>('light');

  const setThemeMode = (newMode: ThemeType) => {
    setMode(newMode);
  };

  const theme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};