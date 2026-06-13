/**
 * useTimer - Timer logic untuk typing test
 * Handles elapsed seconds dan countdown timer dengan cleanup yang proper
 */

import { useState, useEffect, useRef, useCallback } from "react";

export interface TimerState {
  elapsedSeconds: number;
  timeLeft: number;
  isActive: boolean;
}

interface UseTimerOptions {
  initialTimeLeft?: number;
  mode?: "words" | "time" | "quote" | "zen";
}

export function useTimer(options: UseTimerOptions = {}) {
  const { initialTimeLeft = 30, mode = "words" } = options;

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(initialTimeLeft);
  const [isActive, setIsActive] = useState<boolean>(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const elapsedRef = useRef<number>(0);
  const timeLeftRef = useRef<number>(initialTimeLeft);

  // Sync refs dengan state
  useEffect(() => {
    elapsedRef.current = elapsedSeconds;
  }, [elapsedSeconds]);

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  /**
   * Start timer
   */
  const startTimer = useCallback(() => {
    if (intervalRef.current) return; // Already running

    setIsActive(true);

    intervalRef.current = setInterval(() => {
      // Increment elapsed
      setElapsedSeconds((prev) => prev + 1);

      // Handle countdown only in time mode
      if (mode === "time") {
        setTimeLeft((prev) => {
          const next = prev - 1;
          if (next <= 0) {
            // Timer finished
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setIsActive(false);
          }
          return Math.max(0, next);
        });
      }
    }, 1000);
  }, [mode]);

  /**
   * Stop and reset timer (full reset)
   */
  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
    setElapsedSeconds(0);
    setTimeLeft(initialTimeLeft);
    elapsedRef.current = 0;
    timeLeftRef.current = initialTimeLeft;
  }, [initialTimeLeft]);

  /**
   * Finish timer - stop interval but PRESERVE elapsed time for results
   * Returns the captured elapsed seconds at the moment of finishing
   */
  const finishTimer = useCallback((): number => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
    return elapsedRef.current;
  }, []);

  /**
   * Pause timer (untuk future use)
   */
  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
  }, []);

  /**
   * Resume timer
   */
  const resumeTimer = useCallback(() => {
    if (isActive) return; // Already running
    startTimer();
  }, [isActive, startTimer]);

  /**
   * Reset timer ke initial state
   */
  const resetTimer = useCallback((newTimeLeft?: number) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
    setElapsedSeconds(0);
    const resetTime = newTimeLeft !== undefined ? newTimeLeft : initialTimeLeft;
    setTimeLeft(resetTime);
    elapsedRef.current = 0;
    timeLeftRef.current = resetTime;
  }, [initialTimeLeft]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    elapsedSeconds,
    timeLeft,
    isActive,
    startTimer,
    stopTimer,
    finishTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    elapsedRef,
    timeLeftRef
  };
}
