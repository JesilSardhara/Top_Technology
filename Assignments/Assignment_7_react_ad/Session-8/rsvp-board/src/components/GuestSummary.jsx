
import React, { memo } from "react";
import { useRsvpContext } from "../context/RsvpContext";

function GuestSummary() {
  console.log("GuestSummary rendered");

  const { guests } = useRsvpContext();

  const totalHeadcount = guests.reduce(
    (total, guest) => total + guest.headcount,
    0
  );

  const confirmed = guests.filter(
    (guest) => guest.status === "Confirmed"
  ).length;

  const pending = guests.filter(
    (guest) => guest.status === "Pending"
  ).length;

  const declined = guests.filter(
    (guest) => guest.status === "Declined"
  ).length;

  return (
    <div className="summary">

      <h2>Guest Summary</h2>

      <div className="summary-card">
        <h3>Total Guests</h3>
        <p>{guests.length}</p>
      </div>

      <div className="summary-card">
        <h3>Total Headcount</h3>
        <p>{totalHeadcount}</p>
      </div>

      <div className="summary-card">
        <h3>Confirmed</h3>
        <p>{confirmed}</p>
      </div>

      <div className="summary-card">
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>

      <div className="summary-card">
        <h3>Declined</h3>
        <p>{declined}</p>
      </div>

    </div>
  );
}

export default memo(GuestSummary);
