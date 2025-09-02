import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Header: React.FC = () => {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) return null;

  const { toggleTheme } = themeContext;

  return (
    <header>
      <h1>My Themed App</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Header;
