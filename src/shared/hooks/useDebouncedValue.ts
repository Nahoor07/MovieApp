import {useEffect, useState} from 'react';

/** Delays propagating a fast-changing value (e.g. search input). */
export const useDebouncedValue = <T,>(value: T, delayMs = 400): T => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
};
