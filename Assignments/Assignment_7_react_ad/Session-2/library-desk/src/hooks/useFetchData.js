
import { useState, useEffect } from "react";

function useFetchData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // First useEffect: Fetch API data
  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Could not load data");
        }

        const result = await response.json();

        if (!ignore) {
          setData(result);
        }
      } catch (err) {
        if (!ignore) {
          setError("Could not load data");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [url]);

  // Second useEffect: Track last successful update
  useEffect(() => {
    if (data.length > 0) {
      setLastUpdated(new Date());
    }
  }, [data]);

  return {
    data,
    loading,
    error,
    lastUpdated
  };
}

export default useFetchData;
