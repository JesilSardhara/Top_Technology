
import React from "react";
import Dashboard from "./components/Dashboard";
import { RsvpProvider } from "./context/RsvpContext";
import "./App.css";

function App() {
  return (
    <RsvpProvider>

      <div className="app">

        <header>
          <h1>RSVP Guest Board</h1>
          <p>Guest Management Dashboard</p>
        </header>

        <Dashboard />

      </div>

    </RsvpProvider>
  );
}

export default App;
