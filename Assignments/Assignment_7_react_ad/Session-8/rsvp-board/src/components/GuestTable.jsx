
import React from "react";
import { useRsvpContext } from "../context/RsvpContext";
import { useFilterContext } from "../context/FilterContext";
import GuestRow from "./GuestRow";

function GuestTable() {
  const { guests } = useRsvpContext();
  const { filter } = useFilterContext();

  const filteredGuests = guests.filter((guest) => {
    if (filter === "All") {
      return true;
    }

    return guest.status === filter;
  });

  return (
    <div className="guest-table">

      <h2>All Guests</h2>

      <p>
        Showing: {filteredGuests.length} Guests
      </p>

      {filteredGuests.length === 0 ? (
        <p>No Guests Found</p>
      ) : (
        filteredGuests.map((guest) => (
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
