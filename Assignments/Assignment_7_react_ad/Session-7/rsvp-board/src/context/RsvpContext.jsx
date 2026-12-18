
import React, { createContext, useContext, useState } from "react";

const RsvpContext = createContext();

const initialGuests = [
  {
    id: 1,
    name: "Rahul Patel",
    headcount: 2,
    status: "Confirmed"
  },
  {
    id: 2,
    name: "Amit Shah",
    headcount: 3,
    status: "Pending"
  },
  {
    id: 3,
    name: "Neha Mehta",
    headcount: 1,
    status: "Declined"
  },
  {
    id: 4,
    name: "Priya Desai",
    headcount: 4,
    status: "Confirmed"
  }
];

export function RsvpProvider({ children }) {
  const [guests, setGuests] = useState(initialGuests);

  function addGuest(name, headcount) {
    const newGuest = {
      id: Date.now(),
      name: name,
      headcount: headcount,
      status: "Pending"
    };

    setGuests((prevGuests) => [...prevGuests, newGuest]);
  }

  return (
    <RsvpContext.Provider value={{ guests, addGuest }}>
      {children}
    </RsvpContext.Provider>
  );
}

export function useRsvpContext() {
  const context = useContext(RsvpContext);

  if (!context) {
    throw new Error("useRsvpContext must be used inside RsvpProvider");
  }

  return context;
}
