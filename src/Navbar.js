import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navbarClass =
    theme === "light" ? "navbar" : "navbar navbar-dark";

  return (
    <header className={navbarClass}>
      <div>
        <strong>College Portal</strong>
      </div>
      <button className="theme-btn" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
}

export default Navbar;