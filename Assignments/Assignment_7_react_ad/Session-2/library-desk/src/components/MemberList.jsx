
import React from "react";
import useFetchData from "../hooks/useFetchData";
import Spinner from "./Spinner";

function MemberList() {
  const {
    data: members,
    loading,
    error
  } = useFetchData(
    "https://jsonplaceholder.typicode.com/users?_limit=6"
  );

  if (loading) return <Spinner />;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Member List</h2>

      {members.map((member) => (
        <div className="item-card" key={member.id}>
          <h3>{member.name}</h3>
          <p>Email: {member.email}</p>
        </div>
      ))}
    </div>
  );
}

export default MemberList;
