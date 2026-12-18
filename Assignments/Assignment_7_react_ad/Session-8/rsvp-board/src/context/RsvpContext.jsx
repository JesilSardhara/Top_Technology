
import React, {
  createContext,
  useContext,
  useReducer,
  useMemo
} from "react";

const RsvpContext = createContext(null);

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

function rsvpReducer(state, action) {
  switch (action.type) {

    case "add_guest":
      return [
        ...state,
        action.payload
      ];

    case "set_status":
      return state.map((guest) =>
        guest.id === action.payload.id
          ? { ...guest, status: action.payload.status }
          : guest
      );

    case "remove_guest":
      return state.filter(
        (guest) => guest.id !== action.payload
      );

    default:
      return state;
  }
}

export function RsvpProvider({ children }) {
  const [guests, dispatch] = useReducer(
    rsvpReducer,
    initialGuests
  );

  const value = useMemo(
    () => ({ guests, dispatch }),
    [guests]
  );

  return (
    <RsvpContext.Provider value={value}>
      {children}
    </RsvpContext.Provider>
  );
}

export function useRsvpContext() {
  const context = useContext(RsvpContext);

  if (!context) {
    throw new Error(
      "useRsvpContext must be used inside RsvpProvider"
    );
  }

  return context;
}
