/**
 * useLocalStorage - Generic hook untuk localStorage operations
 */

import { useState, useEffect, useCallback } from "react";
import type { ThemeId } from "@/lib/theme-utils";

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void, () => void] {
  // Initialize with initialValue to match server-side rendering
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // Once mounted on client, read from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item) as T);
        }
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
      }
    }
  }, [key]);

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);

        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  // Function to clear the value
  const clearValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn(`Error clearing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, clearValue];
}

/**
 * Specialized hook untuk theme persistence
 */
export function useThemeStorage(
  initialTheme: ThemeId = "fennec-dark"
): [ThemeId, (theme: ThemeId) => void] {
  const [theme, setTheme, _] = useLocalStorage<ThemeId>("fennec-theme", initialTheme);
  return [theme, setTheme];
}
