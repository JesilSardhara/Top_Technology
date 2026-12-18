
import React from "react";
import useFetchData from "../hooks/useFetchData";
import Spinner from "./Spinner";

function BookList({ shelf, setShelf }) {
  const {
    data: albums,
    loading,
    error,
    lastUpdated
  } = useFetchData(
    `https://jsonplaceholder.typicode.com/albums?userId=${shelf}`
  );

  return (
    <div>
      <h2>Book List</h2>

      <label>
        Select Shelf:{" "}
        <select
          value={shelf}
          onChange={(e) => setShelf(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map((number) => (
            <option key={number} value={number}>
              Shelf {number}
            </option>
          ))}
        </select>
      </label>

      {loading && <Spinner />}

      {error && <h3>{error}</h3>}

      {!loading && !error && (
        <div>
          {albums.map((album) => (
            <div className="item-card" key={album.id}>
              <h3>{album.title}</h3>
              <p>Shelf Number: {album.userId}</p>
            </div>
          ))}
        </div>
      )}

      {lastUpdated && (
        <p>
          Updated at: {lastUpdated.toLocaleTimeString("en-GB")}
        </p>
      )}
    </div>
  );
}

export default BookList;
