import { useState, useEffect } from "react";

function useCurr(currency) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check local cache for rates (24 hours validity)
        const cachedData = localStorage.getItem(`rates_${currency}`);
        const cachedTime = localStorage.getItem(`rates_time_${currency}`);
        const now = Date.now();

        if (cachedData && cachedTime && now - cachedTime < 24 * 60 * 60 * 1000) {
          setData(JSON.parse(cachedData));
          setLoading(false);
          return;
        }

        // Fetch real-time exchange rates
        const res = await fetch(
          `https://open.er-api.com/v6/latest/${currency.toUpperCase()}`
        );

        if (!res.ok) throw new Error("Network response was not ok");

        const result = await res.json();

        if (result && result.result === "success" && result.rates) {
          setData(result.rates);

          // Cache the latest rates
          localStorage.setItem(`rates_${currency}`, JSON.stringify(result.rates));
          localStorage.setItem(`rates_time_${currency}`, now);
        } else {
          throw new Error("Invalid data format from API");
        }
      } catch (err) {
        console.error(err);

        // If API fails, use cached data if available
        const cachedData = localStorage.getItem(`rates_${currency}`);
        if (cachedData) {
          setData(JSON.parse(cachedData));
          setError("⚠️ Using cached data due to network issues.");
        } else {
          setError("Failed to fetch currency rates. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, [currency]);

  return { data, loading, error };
}

export default useCurr;
