
import React from "react";
import { useRsvpContext } from "../context/RsvpContext";

function GuestRow({ guest }) {
  const { dispatch } = useRsvpContext();

  function changeStatus(status) {
    dispatch({
      type: "set_status",
      payload: {
        id: guest.id,
        status: status
      }
    });
  }

  function removeGuest() {
    dispatch({
      type: "remove_guest",
      payload: guest.id
    });
  }

  return (
    <div className="guest-row">

      <div className="guest-info">
        <h3>{guest.name}</h3>
        <p>Guest ID: {guest.id}</p>
        <p>Headcount: {guest.headcount}</p>

        <span className={`status ${guest.status.toLowerCase()}`}>
          {guest.status}
        </span>
      </div>

      <div className="guest-actions">

        <button
          onClick={() => changeStatus("Confirmed")}
        >
          Confirmed
        </button>

        <button
          onClick={() => changeStatus("Declined")}
        >
          Declined
        </button>

        <button
          onClick={() => changeStatus("Pending")}
        >
          Pending
        </button>

        <button
          className="delete-btn"
          onClick={removeGuest}
        >
          Remove
        </button>

      </div>

    </div>
  );
}

export default GuestRow;
