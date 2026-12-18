
import React from "react";

function GuestCard({ user }) {
  return (
    <div className="guest-card">
      <h3>{user.name}</h3>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>City:</b> {user.address.city}</p>
      <p><b>Company:</b> {user.company.name}</p>
    </div>
  );
}

export default GuestCard;
