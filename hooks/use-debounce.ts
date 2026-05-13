import { useEffect, useState } from "react";

/**
 * A custom hook that returns a debounced version of the provided value.
 * Useful for delaying network requests until user input has settled.
 *
 * @param value The value to debounce
 * @param delay The delay in milliseconds (default: 500)
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel the timer if the value changes or component unmounts
    // This is the functional part that clear the previous timeout
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
