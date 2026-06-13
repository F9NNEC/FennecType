// AI Typing Coach API communication

import { useState, useCallback } from "react";
import type { Language } from "./useWordGeneration";

export interface CoachResponse {
  rankTitle: string;
  speedCategory: string;
  evaluation: string;
  tips: string[];
}

export function useAICoach() {
  const [coachData, setCoachData] = useState<CoachResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Request AI Coach feedback dari server
  const requestFeedback = useCallback(
    async (
      wpm: number,
      accuracy: number,
      timeSec: number,
      errors: string[],
      language: Language
    ): Promise<CoachResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/coach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ wpm, accuracy, timeSec, errors, language })
        });

        if (!response.ok) {
          throw new Error(`Coach API error: ${response.status}`);
        }

        const data: CoachResponse = await response.json();
        setCoachData(data);
        return data;
      } catch (e) {
        const errorMsg =
          e instanceof Error ? e.message : "Failed to get coach feedback";
        console.error("AI Coach feedback request error:", e);
        setError(errorMsg);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Reset coach state
  const reset = useCallback(() => {
    setCoachData(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return {
    coachData,
    isLoading,
    error,
    requestFeedback,
    reset
  };
}
