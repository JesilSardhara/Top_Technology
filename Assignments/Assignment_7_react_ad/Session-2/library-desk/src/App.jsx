
import React, { useState } from "react";

import BookList from "./components/BookList";
import MemberList from "./components/MemberList";
import IssueList from "./components/IssueList";

import "./App.css";

function App() {
  const [showMembers, setShowMembers] = useState(true);
  const [shelf, setShelf] = useState(1);

  return (
    <div className="app">
      <h1>Library Management Desk</h1>

      <BookList
        shelf={shelf}
        setShelf={setShelf}
      />

      <hr />

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={showMembers}
          onChange={(e) => setShowMembers(e.target.checked)}
        />
        Show Members
      </label>

      {showMembers && <MemberList />}

      <hr />

      <IssueList />
    </div>
  );
}

export default App;
