import React, { createContext, useState } from "react";
export const ThemesContext = createContext();

const ThemesProvider = ({ children }) => {
  const [darkTheme, setDarkTheme] = useState(false);
  return (
    <ThemesContext value={{ darkTheme, setDarkTheme }}>
      {children}
    </ThemesContext>
  );
};

export default ThemesProvider;
