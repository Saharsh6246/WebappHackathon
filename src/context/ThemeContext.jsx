import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [buildMode, setBuildMode] = useState(false);

  return (
    <ThemeContext.Provider value={{ buildMode, setBuildMode }}>
      <div className={buildMode ? 'build-mode-active' : ''}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
