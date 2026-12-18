
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { RsvpProvider } from "./context/RsvpContext";
import { FilterProvider } from "./context/FilterContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RsvpProvider>
      <FilterProvider>
        <App />
      </FilterProvider>
    </RsvpProvider>
  </React.StrictMode>
);
