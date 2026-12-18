
import React from "react";

const ExpenseRow = React.memo(function ExpenseRow({
  expense,
  onDelete
}) {
  console.log("Rendering ExpenseRow:", expense.id);

  return (
    <div className="expense-row">
      <div>
        <h3>{expense.category}</h3>
        <p>Expense ID: {expense.id}</p>
        <p>Month: {expense.month}</p>
      </div>

      <div className="expense-right">
        <strong>₹{expense.amount}</strong>

        <button
          className="delete-btn"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
});

export default ExpenseRow;
