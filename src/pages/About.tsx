import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import styled from "styled-components";

const PageContainer = styled.main<{theme: any}>`
  margin-top: ${({theme}) => theme.headerHeight};
  padding: 2.7rem 1.5rem 1.5rem 1.5rem;
  max-width: 700px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  @media (max-width: 600px) {
    padding-top: 1.2rem;
    max-width: 98vw;
  }
`;

const ThemedButton = styled.button<{theme: any}>`
  background: ${({theme}) => theme.accent};
  color: #fff;
  border: none;
  font-size: 1rem;
  border-radius: ${({theme}) => theme.borderRadius};
  padding: 0.7em 1.4em;
  cursor: pointer;
  margin-top: 2.2rem;
  font-family: inherit;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(56,56,56,0.06);
  &:hover {
    background: #0e517b;
  }
`;

const About: React.FC = () => {
  const { themeStyles } = useTheme();
  return (
    <PageContainer theme={themeStyles}>
      <h1>About</h1>
      <p>
        This app demonstrates advanced theming in React with TypeScript. All major UI elements, font, and layouts are dynamic per theme.
      </p>
      <ThemedButton theme={themeStyles}>More Info</ThemedButton>
    </PageContainer>
  );
};
export default About;
