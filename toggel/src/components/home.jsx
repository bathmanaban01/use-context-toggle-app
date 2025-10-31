import React, { useContext } from "react";
import { ThemeContext } from "./theme";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to the {theme === "light" ? "Light" : "Dark"} Mode 🌗</h1>
      <p>This is a simple example of using useContext in React.</p>
    </div>
  );
};

export default Home;
