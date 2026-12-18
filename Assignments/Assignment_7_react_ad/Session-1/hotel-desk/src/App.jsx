
import { useState } from "react";

import GuestList from "./Task-1-GuestList/GuestList";
import FavouriteButton from "./Task-2-Favourites/FavouriteButton";
import FeedbackList from "./Task-3-FeedbackList/FeedbackList";

function App() {
  const [activeTask, setActiveTask] = useState("task1");

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        Session 1 - Advanced React
      </h1>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        flexWrap: "wrap",
        margin: "20px"
      }}>
        <button onClick={() => setActiveTask("task1")}>
          Task 1 - GuestList
        </button>

        <button onClick={() => setActiveTask("task2")}>
          Task 2 - Favourites
        </button>

        <button onClick={() => setActiveTask("task3")}>
          Task 3 - FeedbackList
        </button>
      </div>

      {activeTask === "task1" && <GuestList />}
      {activeTask === "task2" && <FavouriteButton />}
      {activeTask === "task3" && <FeedbackList />}
    </div>
  );
}

export default App;
