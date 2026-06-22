'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export function useSearch(initialValue = '') {
  const [query, setQuery] = useState(initialValue);
  const router = useRouter();

  useEffect(() => {
    if (initialValue) setQuery(initialValue);
  }, [initialValue]);

  const submitSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (trimmed) {
        router.push(`/search?q=${encodeURIComponent(trimmed)}`);
      }
    },
    [router],
  );

  return { query, setQuery, submitSearch };
}
