
import React, { useReducer, useState } from "react";

import OrderRow from "./OrderRow";

import {
  initialState,
  orderBookReducer
} from "../orderBookReducer";

function OrderBook() {
  const [state, dispatch] = useReducer(
    orderBookReducer,
    initialState
  );

  const [customer, setCustomer] = useState("");
  const [area, setArea] = useState("");
  const [thalis, setThalis] = useState("1");

  function handleAddOrder(e) {
    e.preventDefault();

    const value = Number(thalis);

    if (
      !customer.trim() ||
      !area.trim() ||
      !Number.isInteger(value) ||
      value < 1
    ) {
      alert("Please enter valid order details");
      return;
    }

    dispatch({
      type: "add_order",
      payload: {
        customer: customer.trim(),
        area: area.trim(),
        thalis: value
      }
    });

    setCustomer("");
    setArea("");
    setThalis("1");
  }

  const pendingOrders = state.orders.filter(
    (order) => !order.delivered
  );

  const pendingAmount = pendingOrders.reduce(
    (total, order) => total + order.thalis * 80,
    0
  );

  return (
    <div className="order-book">

      <h1>Tiffin Order Book</h1>

      <form onSubmit={handleAddOrder} className="add-form">

        <h2>Add New Order</h2>

        <input
          type="text"
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          required
        />

        <input
          type="number"
          min="1"
          placeholder="Number of Thalis"
          value={thalis}
          onChange={(e) => setThalis(e.target.value)}
          required
        />

        <button type="submit">Add Order</button>

      </form>

      <h2>All Orders ({state.orders.length})</h2>

      {state.orders.length === 0 ? (
        <p>No Orders Available</p>
      ) : (
        state.orders.map((order) => (
          <OrderRow
            key={order.id}
            order={order}
            dispatch={dispatch}
          />
        ))
      )}

      <div className="order-footer">

        <h2>Pending Bill</h2>

        <p>
          Pending Orders: {pendingOrders.length}
        </p>

        <h2>Pending Amount: ₹{pendingAmount}</h2>

        <button
          className="clear-btn"
          onClick={() =>
            dispatch({ type: "clear_delivered" })
          }
        >
          Clear Delivered
        </button>

      </div>

    </div>
  );
}

export default OrderBook;
