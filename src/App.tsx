import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import styled, { ThemeProvider as StyledThemeProvider } from "styled-components";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";

// For page fade animation
const AnimatedContainer = styled.div<{fade: boolean}>`
  opacity: ${({fade}) => fade ? 1 : 0};
  transition: opacity 0.35s;
`;

const ThemedApp = () => {
  const { themeStyles } = useTheme();
  const [fade, setFade] = useState(true);

  useEffect(() => {
    setFade(false);
    const t = setTimeout(() => setFade(true), 60); // Fade in on mount/theme switch
    return () => clearTimeout(t);
  }, [themeStyles]);

  return (
    <StyledThemeProvider theme={themeStyles}>
      <Header />
      <AnimatedContainer fade={fade}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </AnimatedContainer>
    </StyledThemeProvider>
  );
};

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <ThemedApp />
    </BrowserRouter>
  </ThemeProvider>
);
export default App;
