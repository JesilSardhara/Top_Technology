
import React, { useState } from "react";
import "./Task2.css";

function FavouriteButton() {
  const [count, setCount] = useState(0);
  const [favourite, setFavourite] = useState(false);

  function toggleFavourite() {
    if (favourite) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }

    setFavourite(!favourite);
  }

  return (
    <div className="favourite-box">
      <h1>Favourite System</h1>

      <button onClick={toggleFavourite}>
        {favourite ? "❤️ Remove Favourite" : "🤍 Add Favourite"}
      </button>

      <h2>Favourite Count: {count}</h2>
    </div>
  );
}

export default FavouriteButton;
