
import React, { useEffect, useState } from "react";
import "./Task3.css";

function FeedbackList() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load feedback");
        }
        return response.json();
      })
      .then((data) => {
        setFeedback(data.slice(0, 6));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading Feedback...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="feedback-container">
      <h1>Customer Feedback</h1>

      {feedback.map((item) => (
        <div className="feedback-card" key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <small>Feedback ID: {item.id}</small>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
