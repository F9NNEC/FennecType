// Generate word prompts dan manage words state

import { useState, useCallback } from "react";
import { generateTypingPrompt } from "@/lib/words";

export type TypingMode = "words" | "time" | "quote" | "zen";
export type Language = "english" | "indonesian";

export interface WordGenerationConfig {
  language: Language;
  mode: TypingMode;
  length: number; // words count untuk 'words' mode, seconds untuk 'time' mode
  punctuation: boolean;
  numbers: boolean;
}

export function useWordGeneration() {
  const [prompt, setPrompt] = useState<string>("");
  const [words, setWords] = useState<string[]>([]);

  // Generate new word list
  const generateWords = useCallback((config: WordGenerationConfig) => {
    const genPrompt = generateTypingPrompt({
      language: config.language,
      mode: config.mode,
      length: config.length,
      punctuation: config.punctuation,
      numbers: config.numbers
    });

    setPrompt(genPrompt);
    setWords(genPrompt.split(" ").filter((w) => w.length > 0)); // Filter empty strings
  }, []);

  // Reset words and prompt
  const resetWords = useCallback(() => {
    setPrompt("");
    setWords([]);
  }, []);

  // Get reference word di index
  const getRefWord = useCallback(
    (index: number): string => {
      return words[index] || "";
    },
    [words]
  );

  return {
    prompt,
    words,
    generateWords,
    resetWords,
    getRefWord
  };
}
