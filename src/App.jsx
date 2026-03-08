import { useState } from "react";
import LinkContainer from "./components/LinkContainer";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className={darkMode ? "app app--dark" : "app app--light"}>
      <header className="app-header">
        <input
          id="theme-toggle"
          className="theme-switch-checkbox"
          type="checkbox"
          checked={darkMode}
          onChange={toggleDarkMode}
        />
        <label className="theme-switch" htmlFor="theme-toggle">
          <span className="theme-switch__mountains" />
          <span className="theme-switch__cloud" />
          <span className="theme-switch__sea" />
          <span className="theme-switch__star" />
        </label>
      </header>
      <main className="app-main">
        <LinkContainer />
      </main>
    </div>
  );
}

export default App;