/**
 * useLeaderboard - Manage leaderboard records dan localStorage persistence
 */

import { useState, useCallback, useEffect } from "react";

export interface RunRecord {
  id: string;
  wpm: number;
  accuracy: number;
  mode: string;
  language: string;
  date: string;
}

const STORAGE_KEY = "fennec-leaderboard";
const MAX_RECORDS = 50;

export function useLeaderboard() {
  const [records, setRecords] = useState<RunRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Load leaderboard dari localStorage pada mount
   */
  useEffect(() => {
    if (typeof window === "undefined") {
      setIsLoading(false);
      return;
    }

    try {
      const savedRecords = localStorage.getItem(STORAGE_KEY);
      if (savedRecords) {
        const parsed = JSON.parse(savedRecords);
        setRecords(Array.isArray(parsed) ? parsed : []);
      }
    } catch (e) {
      console.error("Failed to parse leaderboard from localStorage", e);
      setRecords([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Add new record ke leaderboard
   */
  const addRecord = useCallback(
    (record: Omit<RunRecord, "id">) => {
      const newRecord: RunRecord = {
        ...record,
        id: `run-${Date.now()}-${record.wpm}`
      };

      // Add to front, keep only MAX_RECORDS
      const updated = [newRecord, ...records].slice(0, MAX_RECORDS);
      setRecords(updated);

      // Persist to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {
          console.error("Failed to save leaderboard to localStorage", e);
        }
      }

      return newRecord;
    },
    [records]
  );

  /**
   * Clear all records
   */
  const clearAllRecords = useCallback(() => {
    setRecords([]);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.error("Failed to clear leaderboard from localStorage", e);
      }
    }
  }, []);

  /**
   * Get top N records
   */
  const getTopRecords = useCallback(
    (count: number = 10): RunRecord[] => {
      return records.slice(0, count);
    },
    [records]
  );

  /**
   * Get personal best WPM
   */
  const getPersonalBestWPM = useCallback((): number => {
    if (records.length === 0) return 0;
    return Math.max(...records.map((r) => r.wpm));
  }, [records]);

  /**
   * Get average accuracy
   */
  const getAverageAccuracy = useCallback((): number => {
    if (records.length === 0) return 0;
    const sum = records.reduce((acc, r) => acc + r.accuracy, 0);
    return Math.round(sum / records.length);
  }, [records]);

  return {
    records,
    isLoading,
    addRecord,
    clearAllRecords,
    getTopRecords,
    getPersonalBestWPM,
    getAverageAccuracy
  };
}
