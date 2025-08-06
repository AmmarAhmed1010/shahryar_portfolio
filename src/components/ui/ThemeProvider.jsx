import React, { createContext, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const ThemeProvider = ({ children, isDarkMode }) => {
  const theme = {
    isDarkMode,
    colors: {
      primary: isDarkMode ? '#1a1a1a' : '#ffffff',
      secondary: isDarkMode ? '#2d2d2d' : '#f5f5f5',
      accent: '#007AFF',
      text: isDarkMode ? '#ffffff' : '#000000',
      textSecondary: isDarkMode ? '#a0a0a0' : '#666666',
    },
    gradients: {
      primary: isDarkMode 
        ? 'from-gray-900 via-black to-gray-800'
        : 'from-gray-50 via-white to-gray-100',
      accent: 'from-blue-500 to-purple-600',
      ios: 'from-blue-400 to-cyan-400',
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div className={isDarkMode ? 'dark' : 'light'}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
