
import React, { useState } from "react";

function OrderRow({ order, dispatch }) {
  const [isEditing, setIsEditing] = useState(false);

  const [area, setArea] = useState(order.area);
  const [thalis, setThalis] = useState(String(order.thalis));

  function handleSave() {
    const value = Number(thalis);

    if (!area.trim() || !Number.isInteger(value) || value < 1) {
      alert("Please enter valid area and thalis");
      return;
    }

    dispatch({
      type: "edit_order",
      payload: {
        id: order.id,
        area: area.trim(),
        thalis: value
      }
    });

    setIsEditing(false);
  }

  function handleCancel() {
    setArea(order.area);
    setThalis(String(order.thalis));
    setIsEditing(false);
  }

  return (
    <div className="order-row">

      <div>
        <h3>{order.customer}</h3>

        {isEditing ? (
          <div className="edit-fields">
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Enter area"
            />

            <input
              type="number"
              min="1"
              value={thalis}
              onChange={(e) => setThalis(e.target.value)}
              placeholder="Number of thalis"
            />

            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        ) : (
          <>
            <p>Area: {order.area}</p>
            <p>Thalis: {order.thalis}</p>
          </>
        )}

        <p>
          Status: {order.delivered ? "Delivered" : "Pending"}
        </p>
      </div>

      <div className="row-buttons">

        {!isEditing && (
          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}

        <button
          onClick={() =>
            dispatch({
              type: "mark_delivered",
              payload: order.id
            })
          }
        >
          {order.delivered ? "Mark Pending" : "Mark Delivered"}
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            dispatch({
              type: "delete_order",
              payload: order.id
            })
          }
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default OrderRow;
