
import React, {
  useState,
  useMemo,
  useCallback
} from "react";

import ExpenseRow from "./components/ExpenseRow";
import "./App.css";

// Generate 5000 expenses only once
const categories = [
  "Food",
  "Travel",
  "Rent",
  "Bills",
  "Shopping"
];

function generateExpenses() {
  return Array.from({ length: 5000 }, (_, index) => ({
    id: index + 1,
    category: categories[Math.floor(Math.random() * categories.length)],
    amount: Math.floor(Math.random() * 4991) + 10,
    month: Math.floor(Math.random() * 12) + 1
  }));
}

function App() {
  const [expenses, setExpenses] = useState(generateExpenses);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [clicks, setClicks] = useState(0);

  // useCallback: Delete function is created only once
  const handleDelete = useCallback((id) => {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  }, []);

  // useMemo: Filter and calculate total
  const { filteredExpenses, total } = useMemo(() => {
    console.log("Filtering expenses...");

    console.time("filter");

    const filtered = expenses.filter((expense) => {
      return (
        selectedCategory === "All" ||
        expense.category === selectedCategory
      );
    });

    const sum = filtered.reduce(
      (total, expense) => total + expense.amount,
      0
    );

    console.timeEnd("filter");

    return {
      filteredExpenses: filtered,
      total: sum
    };
  }, [expenses, selectedCategory]);

  return (
    <div className="app">
      <h1>Expense Explorer</h1>

      <div className="stats">
        <h3>Total Expenses: {expenses.length}</h3>
        <h3>Matching Expenses: {filteredExpenses.length}</h3>
        <h2>Total Amount: ₹{total.toLocaleString("en-IN")}</h2>
      </div>

      <div className="controls">
        <label>
          Select Category:{" "}
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <button onClick={() => setClicks((prev) => prev + 1)}>
          Clicks: {clicks}
        </button>
      </div>

      <h2>Expense List (First 50 Matching Rows)</h2>

      <div className="expense-list">
        {filteredExpenses.slice(0, 50).map((expense) => (
          <ExpenseRow
            key={expense.id}
            expense={expense}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
