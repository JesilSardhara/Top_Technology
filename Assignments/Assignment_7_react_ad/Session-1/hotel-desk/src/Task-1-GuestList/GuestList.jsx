
import React, { useEffect, useState } from "react";
import GuestCard from "./GuestCard";
import "./Task1.css";

function GuestList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data.slice(0, 8));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading Guests...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="guest-container">
      <h1>Hotel Guest List</h1>
      <div className="guest-grid">
        {users.map((user) => (
          <GuestCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default GuestList;
