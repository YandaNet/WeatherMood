import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const lightColors = {
  background: '#F2F5F8',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subText: '#666666',
  primary: '#007AFF',
  border: '#E0E0E0',
  danger: '#D93025',
  badgeBg: '#EAF3FF',
};

const darkColors = {
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  subText: '#AAAAAA',
  primary: '#0A84FF',
  border: '#333333',
  danger: '#FF453A',
  badgeBg: '#1C2C42',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('appTheme');
        if (savedTheme === 'dark') setIsDark(true);
      } catch (error) {
        console.log('Помилка завантаження теми:', error);
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    try {
      const nextTheme = !isDark;
      setIsDark(nextTheme);
      await AsyncStorage.setItem('appTheme', nextTheme ? 'dark' : 'light');
    } catch (error) {
      console.log('Помилка збереження теми:', error);
    }
  };

  const resetTheme = async () => {
    setIsDark(false);
    await AsyncStorage.removeItem('appTheme');
  };

  const theme = {
    isDark,
    colors: isDark ? darkColors : lightColors,
    toggleTheme,
    resetTheme,
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);