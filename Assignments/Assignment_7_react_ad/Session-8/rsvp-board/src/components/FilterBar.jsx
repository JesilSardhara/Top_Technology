
import React from "react";
import { useFilterContext } from "../context/FilterContext";

function FilterBar() {
  const { filter, setFilter } = useFilterContext();

  const filters = [
    "All",
    "Confirmed",
    "Declined",
    "Pending"
  ];

  return (
    <div className="filter-bar">
      <h2>Filter Guests</h2>

      <div className="filter-buttons">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "active-filter" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
