
import React from "react";

function GuestRow({ guest }) {
  return (
    <div className="guest-row">

      <div>
        <h3>{guest.name}</h3>
        <p>Guest ID: {guest.id}</p>
      </div>

      <p>Headcount: {guest.headcount}</p>

      <span className={`status ${guest.status.toLowerCase()}`}>
        {guest.status}
      </span>

    </div>
  );
}

export default GuestRow;
