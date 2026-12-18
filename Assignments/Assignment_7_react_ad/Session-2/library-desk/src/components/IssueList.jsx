
import React from "react";
import useFetchData from "../hooks/useFetchData";
import Spinner from "./Spinner";

function IssueList() {
  const {
    data: todos,
    loading,
    error
  } = useFetchData(
    "https://jsonplaceholder.typicode.com/todos?_limit=10"
  );

  if (loading) return <Spinner />;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Issue List</h2>

      {todos.map((todo) => (
        <div className="item-card" key={todo.id}>
          <h3>{todo.title}</h3>

          <p>
            Status: {todo.completed ? "Returned" : "Issued"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default IssueList;
