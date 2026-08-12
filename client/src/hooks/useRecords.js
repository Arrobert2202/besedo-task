import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'http://localhost:3001/api/records';

/**
 * Fetches and manages the state of employee records.
 * Provides a stable refetch function for manual cache invalidation.
 * 
 * @returns {{ records: Array<Object>, loading: boolean, error: string|null, refetch: Function }}
 */
export function useRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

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
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  return { records, loading, error, refetch: fetchRecords };
}
