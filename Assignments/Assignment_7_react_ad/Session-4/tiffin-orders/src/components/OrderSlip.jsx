
import React, { useReducer, useState } from "react";
import { initialState, orderReducer } from "../orderReducer";

function OrderSlip() {
  const [state, dispatch] = useReducer(
    orderReducer,
    initialState
  );

  const [inputValue, setInputValue] = useState(
    String(initialState.thali)
  );

  const thaliAmount = state.thali * 80;
  const rotiAmount = state.extraRoti * 8;
  const sweetAmount = state.sweet ? 20 : 0;

  const totalAmount = thaliAmount + rotiAmount + sweetAmount;

  function handleThaliChange(e) {
    const value = e.target.value;

    setInputValue(value);

    dispatch({
      type: "set_thali",
      payload: value
    });
  }

  function handleReset() {
    dispatch({ type: "reset" });
    setInputValue("1");
  }

  return (
    <div className="order-container">
      <h1>Tiffin Order System</h1>

      <div className="order-card">
        <h2>Thali Order</h2>

        <h3>Number of Thalis: {state.thali}</h3>

        <div className="button-group">
          <button
            onClick={() => dispatch({ type: "add_thali" })}
          >
            + Add Thali
          </button>

          <button
            onClick={() => dispatch({ type: "remove_thali" })}
          >
            - Remove Thali
          </button>

          <button onClick={handleReset}>
            Reset
          </button>
        </div>

        <hr />

        <h2>Extra Items</h2>

        <p>Extra Roti: {state.extraRoti}</p>

        <button
          onClick={() => dispatch({ type: "add_roti" })}
        >
          + Add 2 Roti
        </button>

        <div className="sweet-section">
          <label>
            <input
              type="checkbox"
              checked={state.sweet}
              onChange={() =>
                dispatch({ type: "toggle_sweet" })
              }
            />
            Add Sweet (₹20)
          </label>
        </div>

        <hr />

        <h2>Set Number of Thalis</h2>

        <input
          type="number"
          min="1"
          max="10"
          value={inputValue}
          onChange={handleThaliChange}
          placeholder="Enter 1 to 10"
        />

        <p>Allowed quantity: 1 to 10</p>

        <hr />

        <h2>Order Bill</h2>

        <div className="bill">
          <p>Thali: {state.thali} × ₹80 = ₹{thaliAmount}</p>

          <p>
            Extra Roti: {state.extraRoti} × ₹8 = ₹{rotiAmount}
          </p>

          <p>Sweet: ₹{sweetAmount}</p>

          <h2>Total Amount: ₹{totalAmount}</h2>
        </div>
      </div>
    </div>
  );
}

export default OrderSlip;
