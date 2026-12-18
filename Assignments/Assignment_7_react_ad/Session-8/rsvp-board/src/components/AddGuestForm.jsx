
import React, { useState } from "react";
import { useRsvpContext } from "../context/RsvpContext";

function AddGuestForm() {
  const { dispatch } = useRsvpContext();

  const [name, setName] = useState("");
  const [headcount, setHeadcount] = useState("1");

  function handleSubmit(e) {
    e.preventDefault();

    const value = Number(headcount);

    if (!name.trim()) {
      alert("Please enter guest name");
      return;
    }

    if (!Number.isInteger(value) || value < 1 || value > 5) {
      alert("Headcount must be between 1 and 5");
      return;
    }

    dispatch({
      type: "add_guest",
      payload: {
        id: Date.now(),
        name: name.trim(),
        headcount: value,
        status: "Pending"
      }
    });

    setName("");
    setHeadcount("1");
  }

  return (
    <div className="add-guest">
      <h2>Add New Guest</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Guest Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          min="1"
          max="5"
          placeholder="Headcount"
          value={headcount}
          onChange={(e) => setHeadcount(e.target.value)}
        />

        <button type="submit">Add Guest</button>
      </form>
    </div>
  );
}

export default AddGuestForm;
