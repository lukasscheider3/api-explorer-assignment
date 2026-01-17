import { useState, useCallback } from 'react';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * A custom hook to handle API requests.
 * @param apiFunc The function that performs the API call.
 * @returns An object containing the data, loading state, error state, and the request function.
 */
export function useApi<T, P extends any[]>(
  apiFunc: (...args: P) => Promise<T>
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const request = useCallback(async (...args: P) => {
    setState(prevState => ({ ...prevState, loading: true, error: null }));
    try {
      const result = await apiFunc(...args);
      setState({ data: result, loading: false, error: null });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setState({ data: null, loading: false, error: errorMessage });
    }
  }, [apiFunc]);

  return { ...state, request };
}
