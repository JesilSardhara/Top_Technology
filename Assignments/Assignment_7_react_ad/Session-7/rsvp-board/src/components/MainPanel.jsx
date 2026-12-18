
import React from "react";
import GuestTable from "./GuestTable";
import AddGuestForm from "./AddGuestForm";

function MainPanel() {
  return (
    <main className="main-panel">

      <AddGuestForm />

      <GuestTable />

    </main>
  );
}

export default MainPanel;
