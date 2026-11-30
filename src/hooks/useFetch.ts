import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DependencyList,
} from "react";
import type { ApiResult } from "@/types/api";

export interface UseFetchOptions {
  enabled?: boolean;
}

export interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(
  fetchFunction: (signal: AbortSignal) => Promise<ApiResult<T>>,
  deps: DependencyList = [],
  options: UseFetchOptions = {}
): UseFetchResult<T> {
  const { enabled = true } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFunctionRef = useRef(fetchFunction);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    fetchFunctionRef.current = fetchFunction;
  }, [fetchFunction]);

  const startFetch = useCallback(async (isRefresh: boolean) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const result = await fetchFunctionRef.current(controller.signal);

      if (controller.signal.aborted) {
        return;
      }

      if (result.success) {
        setData(result.data);
        setError(null);
      } else if (result.status !== 499) {
        setError(result.error);
      }
    } catch (err: unknown) {
      if (controller.signal.aborted) {
        return;
      }

      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  const refetch = useCallback(() => {
    if (!enabled) return;
    startFetch(true);
  }, [enabled, startFetch]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) {
        startFetch(false);
      }
    });

    return () => {
      cancelled = true;
      controllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, startFetch, ...deps]);

  return {
    data,
    loading,
    refreshing,
    error,
    refetch,
  };
}
