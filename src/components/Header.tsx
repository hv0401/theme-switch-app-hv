import React from "react";
import styled from "styled-components";
import { useTheme } from "../contexts/ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";
import { Link } from "react-router-dom";

const HeaderContainer = styled.header<{ themeStyles: any }>`
  height: ${({ themeStyles }) => themeStyles.headerHeight};
  background: ${({ themeStyles }) => themeStyles.primary};
  color: ${({ themeStyles }) => themeStyles.background};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  z-index: 100;
  padding: 0 1.5rem;
  transition: background 0.4s;
`;

const Logo = styled.div`
  font-family: inherit;
  font-weight: bold;
  font-size: 1.25rem;
  letter-spacing: 2px;
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.7rem;
  a {
    color: inherit;
    text-decoration: none;
    font-weight: 500;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Header: React.FC = () => {
    const { themeStyles } = useTheme();
    return (
        <HeaderContainer themeStyles={themeStyles}>
            <Logo>MyReactApp</Logo>
            <NavLinks>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </NavLinks>
            <ThemeSwitcher />
        </HeaderContainer>
    );
};
export default Header;
