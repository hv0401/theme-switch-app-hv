import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import CardList from "../components/CardList";
import styled, { createGlobalStyle } from "styled-components";

const Global = createGlobalStyle<{theme: any}>`
  body {
    font-family: ${({theme}) => theme.font};
    margin: 0;
    background: ${({theme}) => theme.background};
    color: ${({theme}) => theme.secondary};
    transition: background 0.4s, color 0.4s, font-family 0.4s;
    min-height: 100vh;
  }
`;

const PageContainer = styled.main<{theme: any}>`
  margin-top: ${({theme}) => theme.headerHeight};
  padding: 2.8rem 1rem 1.5rem 1rem;
  max-width: 1100px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 600px) {
    padding-top: 1.3rem;
    max-width: 98vw;
  }
`;

const ThemedButton = styled.button<{theme: any}>`
  background: ${({theme}) => theme.accent};
  color: #fff;
  border: none;
  font-size: 1.03rem;
  border-radius: ${({theme}) => theme.borderRadius};
  padding: 0.72em 1.34em;
  cursor: pointer;
  margin-top: 2.2rem;
  font-family: inherit;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(56,56,56,0.06);
  &:hover {
    background: #0f5abc;
  }
`;

const Home: React.FC = () => {
  const { themeStyles } = useTheme();
  return (
    <>
      <Global theme={themeStyles} />
      <PageContainer theme={themeStyles}>
        <h1>Welcome to Themed React App</h1>
        <p>
          Switch between themes from the header. Each theme changes not just colors, but the whole layout and feel. Data below is fetched live from an API.
        </p>
        <ThemedButton theme={themeStyles}>Click me</ThemedButton>
        <CardList />
      </PageContainer>
    </>
  );
};
export default Home;
