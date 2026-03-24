import { useState, useEffect, useCallback } from "react";

/**
 * useFetch – generic hook for API calls.
 *
 * @param {Function} fetchFn  – async function returning an axios response
 * @param {Array}    deps     – dependency array (re-run when changed)
 *
 * Returns { data, loading, error, refetch }
 */
export default function useFetch(fetchFn, deps = []) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFn();
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line

  useEffect(() => { run(); }, [run]);

  return { data, loading, error, refetch: run };
}
