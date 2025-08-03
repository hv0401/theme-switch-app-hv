import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { themes, ThemeType } from "../themes";

type ThemeContextType = {
  themeName: ThemeType;
  setTheme: (theme: ThemeType) => void;
  themeStyles: typeof themes["theme1"];
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeName] = useState<ThemeType>(() => {
    const stored = localStorage.getItem("appTheme");
    return (stored as ThemeType) || "theme1";
  });

  useEffect(() => {
    localStorage.setItem("appTheme", themeName);
  }, [themeName]);

  const setTheme = (theme: ThemeType) => setThemeName(theme);

  return (
    <ThemeContext.Provider value={{
      themeName,
      setTheme,
      themeStyles: themes[themeName]
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used in ThemeProvider");
  return ctx;
};
