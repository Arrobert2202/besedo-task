import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'http://localhost:3001/api/records';

export function useRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // useCallback with empty deps ensures this function reference is stable
  // across renders — prevents useEffect from re-running unnecessarily
  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_BASE);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const data = await response.json();
      setRecords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      // finally runs whether the fetch succeeded or failed
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  return { records, loading, error, refetch: fetchRecords };
}