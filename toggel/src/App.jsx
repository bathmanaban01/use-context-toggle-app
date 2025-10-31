import React, { useState } from "react";
import { ThemeContext } from "./components/theme";
import Navbar from "./components/nav";
import Home from "./components/home";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "#fff" : "#222",
          color: theme === "light" ? "#000" : "#fff",
          minHeight: "100vh",
          transition: "0.3s ease",
        }}
      >
        <Navbar />
        <Home />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
