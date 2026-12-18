
import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [refreshCount, setRefreshCount] = useState(0);

  return (
    <div className="app">

      <header>
        <h1>RSVP Guest Board</h1>
        <p>Guest Management Dashboard</p>

        <button
          onClick={() => setRefreshCount((prev) => prev + 1)}
        >
          Refresh
        </button>

        <p>Refresh Count: {refreshCount}</p>
      </header>

      <Dashboard />

    </div>
  );
}

export default App;
