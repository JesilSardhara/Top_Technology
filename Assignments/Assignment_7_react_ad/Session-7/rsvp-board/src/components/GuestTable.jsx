
import React from "react";
import { useRsvpContext } from "../context/RsvpContext";
import GuestRow from "./GuestRow";

function GuestTable() {
  const { guests } = useRsvpContext();

  return (
    <div className="guest-table">

      <h2>All Guests</h2>

      {guests.length === 0 ? (
        <p>No Guests Available</p>
      ) : (
        guests.map((guest) => (
          <GuestRow
            key={guest.id}
            guest={guest}
          />
        ))
      )}

    </div>
  );
}

export default GuestTable;
