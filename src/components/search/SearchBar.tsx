'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearch } from '@/hooks/useSearch';

export function SearchBar({ initialValue = '' }: { initialValue?: string }) {
  const { query, setQuery, submitSearch } = useSearch(initialValue);
  const [input, setInput] = useState(initialValue);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setInput(initialValue);
  }, [initialValue]);

  const handleChange = useCallback(
    (value: string) => {
      setInput(value);
      setQuery(value);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => submitSearch(value), 300);
    },
    [setQuery, submitSearch],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        if (timerRef.current) clearTimeout(timerRef.current);
        submitSearch(input);
      }
    },
    [input, submitSearch],
  );

  const handleClear = useCallback(() => {
    setInput('');
    setQuery('');
  }, [setQuery]);

  return (
    <div className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="搜索课程、教程、知识点..."
        className="w-full rounded-lg bg-muted px-4 py-2 pl-10 pr-8 text-sm text-foreground border border-transparent focus:border-primary focus:outline-none transition-colors placeholder:text-muted-foreground"
      />
      {input && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
