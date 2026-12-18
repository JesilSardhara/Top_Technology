
import ConnectionStatus from "./components/ConnectionStatus";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header>
        <h1>Gym Desk</h1>
        <p>Firebase Integration Dashboard</p>
      </header>

      <ConnectionStatus />

    </div>
  );
}

export default App;
