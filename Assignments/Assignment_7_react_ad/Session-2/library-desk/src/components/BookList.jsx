
import React from "react";
import useFetchData from "../hooks/useFetchData";

function BookList() {
  const {
    data: albums,
    loading,
    error
  } = useFetchData(
    "https://jsonplaceholder.typicode.com/albums?_limit=12"
  );

  if (loading) return <h3>Loading Books...</h3>;
  if (error) return <h3>Error: {error}</h3>;

  return (
    <div>
      <h2>Book List</h2>

      {albums.map((album) => (
        <div className="item-card" key={album.id}>
          <h3>{album.title}</h3>
          <p>Shelf Number: {album.userId}</p>
        </div>
      ))}
    </div>
  );
}

export default BookList;
