import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const ThemeSwitcher: React.FC = () => {
  const { themeName, setTheme } = useTheme();
  return (
    <select
      aria-label="Select theme"
      value={themeName}
      onChange={e => setTheme(e.target.value as any)}
      style={{
        fontSize: '1rem',
        padding: '0.5rem 0.8rem',
        borderRadius: 6,
        outline: "none"
      }}
    >
      <option value="theme1">Theme 1: Minimalist</option>
      <option value="theme2">Theme 2: Dark Sidebar</option>
      <option value="theme3">Theme 3: Colorful Cards</option>
    </select>
  );
};

export default ThemeSwitcher;
