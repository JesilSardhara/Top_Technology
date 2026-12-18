
import React from "react";
import GuestTable from "./GuestTable";
import AddGuestForm from "./AddGuestForm";
import FilterBar from "./FilterBar";

function MainPanel() {
  return (
    <main className="main-panel">

      <AddGuestForm />

      <FilterBar />

      <GuestTable />

    </main>
  );
}

export default MainPanel;
