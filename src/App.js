import React, { useContext } from "react";
import "./index.css";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";

function App() {
  const { theme } = useContext(ThemeContext);

  const appClass =
    theme === "light"
      ? "app-root app-light"
      : "app-root app-dark";

  return (
    <div className={appClass}>
      <Navbar />
      <Dashboard />
    </div>
  );
}

export default App;