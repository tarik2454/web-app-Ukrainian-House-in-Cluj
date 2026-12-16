import { useEffect, useState } from "react";

const apiBaseUrl =
  import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "") ||
  "http://localhost:3001/api";

export function useApiCollection<T>(resource: "events" | "news", fallback: T[]) {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    const request = new AbortController();

    fetch(`${apiBaseUrl}/${resource}`, { signal: request.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json();
        if (!request.signal.aborted && Array.isArray(data)) setItems(data);
      })
      .catch(() => {
        // Keep the bundled content available while the API is unreachable.
      });

    return () => request.abort();
  }, [resource]);

  return items;
}
