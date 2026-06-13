//Core typing game state dan logic management, Handles keyboard input, keystroke tracking, accuracy calculation, dan test lifecycle

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  useReducer
} from "react";
import { calculateAccuracy, calculateWPM } from "@/lib/accuracy-calculator";
import { synth } from "@/lib/keyboard-synth";

export interface TypingGameState {
  // Current typing state
  activeWordIndex: number;
  activeInputStr: string;
  typedWords: string[];

  // Keystroke metrics
  totalKeysPressed: number;
  correctKeysPressed: number;

  // Test lifecycle
  testActive: boolean;
  testComplete: boolean;

  // Results
  wpmLog: { sec: number; wpm: number; acc: number }[];
  finalWpmValue: number;
  finalAccuracyValue: number;
}

interface TypingGameActions {
  // Input handlers
  handleCharTyped: (newInput: string) => void;
  handleBackspace: () => void;
  handleEnter: () => void;

  // Test control
  startTest: () => void;
  finishTest: (elapsedSeconds: number) => void;
  resetTest: () => void;

  // Utility
  getRefWord: (index: number) => string;
  isTestComplete: () => boolean;
}

export function useTypingGame(
  words: string[],
  onTestComplete?: (state: TypingGameState) => void
): [TypingGameState, TypingGameActions] {
  // Main state
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [activeInputStr, setActiveInputStr] = useState("");
  const [typedWords, setTypedWords] = useState<string[]>([]);
  const [testActive, setTestActive] = useState(false);
  const [testComplete, setTestComplete] = useState(false);
  const [wpmLog, setWpmLog] = useState<{ sec: number; wpm: number; acc: number }[]>([]);
  const [finalWpmValue, setFinalWpmValue] = useState(0);
  const [finalAccuracyValue, setFinalAccuracyValue] = useState(0);

  // Refs for keystroke tracking
  const totalKeysPressedRef = useRef(0);
  const correctKeysPressedRef = useRef(0);

  // Mirror refs dengan state for external access
  const [totalKeysPressed, setTotalKeysPressed] = useState(0);
  const [correctKeysPressed, setCorrectKeysPressed] = useState(0);

  // Sync refs dengan state for compatibility
  useEffect(() => {
    setTotalKeysPressed(totalKeysPressedRef.current);
  }, []);

  useEffect(() => {
    setCorrectKeysPressed(correctKeysPressedRef.current);
  }, []);

  // Get reference word di index tertentu
  const getRefWord = useCallback(
    (index: number): string => {
      return words[index] || "";
    },
    [words]
  );

  // Handle normal character typing
  const handleNormalCharacter = useCallback(
    (newInput: string) => {
      const prevLen = activeInputStr.length;
      const nextLen = newInput.length;

      if (nextLen > prevLen) {
        // Keystroke was typed (forward flow)
        totalKeysPressedRef.current++;
        setTotalKeysPressed((prev) => prev + 1);

        // Check if character matches reference
        const targetWord = getRefWord(activeWordIndex);
        const charTyped = newInput[newInput.length - 1];
        const targetChar = targetWord[newInput.length - 1];

        if (charTyped === targetChar) {
          correctKeysPressedRef.current++;
          setCorrectKeysPressed((prev) => prev + 1);
        }
      }

      setActiveInputStr(newInput);
    },
    [activeWordIndex, activeInputStr, getRefWord]
  );

  // Handle space, word completion, Character-level correct/total counts are already tracked in handleNormalCharacter.

  const handleSpaceKey = useCallback(() => {
    const finishedWord = activeInputStr;
    const refWord = getRefWord(activeWordIndex);

    // Count space as a keystroke
    totalKeysPressedRef.current++;
    setTotalKeysPressed((prev) => prev + 1);

    // Space is "correct" only if the entire word was typed correctly
    if (finishedWord === refWord && refWord.length > 0) {
      correctKeysPressedRef.current++;
      setCorrectKeysPressed((prev) => prev + 1);
    }

    // Move to next word
    const updatedTyped = [...typedWords, finishedWord];
    setTypedWords(updatedTyped);
    setActiveInputStr("");

    // Check if test should end (all words typed)
    if (activeWordIndex + 1 >= words.length) {
      // Auto-finalize test
      setTestActive(false);
      setTestComplete(true);
    } else {
      setActiveWordIndex((prev) => prev + 1);
    }
  }, [activeWordIndex, activeInputStr, typedWords, words.length, getRefWord]);

  // Handle input change, distinguish space vs normal char
  const handleCharTyped = useCallback(
    (newInput: string) => {
      if (testComplete) return;

      // Start test on first keystroke
      if (!testActive) {
        setTestActive(true);
      }

      // Play keyboard sound
      synth.play();

      // Check if space was typed
      if (newInput.endsWith(" ")) {
        handleSpaceKey();
      } else {
        handleNormalCharacter(newInput);
      }
    },
    [testActive, testComplete, handleSpaceKey, handleNormalCharacter]
  );

  // Handle backspace, go back to previous word if current input is empty
  const handleBackspace = useCallback(() => {
    if (activeInputStr === "" && activeWordIndex > 0) {
      // Go back to previous word
      const prevWord = typedWords[typedWords.length - 1] || "";
      const refWord = getRefWord(activeWordIndex - 1);

      // Undo the space keystroke
      totalKeysPressedRef.current--;
      setTotalKeysPressed((prev) => Math.max(0, prev - 1));

      // Undo space correct (if the word was fully correct)
      if (prevWord === refWord && refWord.length > 0) {
        correctKeysPressedRef.current--;
        setCorrectKeysPressed((prev) => Math.max(0, prev - 1));
      }

      // Undo character-level counts for the previous word, Each character typed added 1 to totalKeysPressed
      totalKeysPressedRef.current -= prevWord.length;
      setTotalKeysPressed((prev) => Math.max(0, prev - prevWord.length));

      // Count how many chars were correct and undo those
      let charCorrects = 0;
      for (let i = 0; i < prevWord.length; i++) {
        if (prevWord[i] === refWord[i]) {
          charCorrects++;
        }
      }
      correctKeysPressedRef.current -= charCorrects;
      setCorrectKeysPressed((prev) => Math.max(0, prev - charCorrects));

      // Update state
      const updatedTyped = typedWords.slice(0, -1);
      setTypedWords(updatedTyped);
      setActiveWordIndex((prev) => prev - 1);
      setActiveInputStr(prevWord);

      synth.play();
    }
  }, [activeInputStr, activeWordIndex, typedWords, getRefWord]);

  // Finalize test, calculate results
  const finishTest = useCallback((elapsedSeconds: number) => { // ✨ Tambahkan parameter di sini
    setTestActive(false);
    setTestComplete(true);

    // avoid division by zero or negative time
    const validSeconds = Math.max(1, elapsedSeconds);

    const finalWpm = calculateWPM(correctKeysPressedRef.current, validSeconds);
    const finalAcc = calculateAccuracy(
      correctKeysPressedRef.current,
      totalKeysPressedRef.current
    );

    setFinalWpmValue(finalWpm);
    setFinalAccuracyValue(finalAcc);

    // Callback with state for parent component
    if (onTestComplete) {
      onTestComplete({
        activeWordIndex,
        activeInputStr,
        typedWords,
        totalKeysPressed: totalKeysPressedRef.current,
        correctKeysPressed: correctKeysPressedRef.current,
        testActive: false,
        testComplete: true,
        wpmLog,
        finalWpmValue: finalWpm,
        finalAccuracyValue: finalAcc
      });
    }
  }, [activeWordIndex, activeInputStr, typedWords, wpmLog, onTestComplete]);

  // Reset test to initial state
  const resetTest = useCallback(() => {
    setActiveWordIndex(0);
    setActiveInputStr("");
    setTypedWords([]);
    setTestActive(false);
    setTestComplete(false);
    setWpmLog([]);
    setFinalWpmValue(0);
    setFinalAccuracyValue(0);

    totalKeysPressedRef.current = 0;
    correctKeysPressedRef.current = 0;
    setTotalKeysPressed(0);
    setCorrectKeysPressed(0);
  }, []);

  // Update WPM log (called from timer hook every second)
  const updateWpmLog = useCallback(
    (elapsedSeconds: number) => {
      const currentWPM = calculateWPM(
        correctKeysPressedRef.current,
        elapsedSeconds
      );
      const currentAcc = calculateAccuracy(
        correctKeysPressedRef.current,
        totalKeysPressedRef.current
      );

      setWpmLog((prev) => [
        ...prev,
        { sec: elapsedSeconds, wpm: currentWPM, acc: currentAcc }
      ]);
    },
    []
  );

  // Check if test should auto-complete (all words typed)
  const isTestComplete = useCallback((): boolean => {
    return (
      testActive &&
      !testComplete &&
      words.length > 0 &&
      activeWordIndex === words.length - 1 &&
      activeInputStr === getRefWord(words.length - 1)
    );
  }, [testActive, testComplete, words, activeWordIndex, activeInputStr, getRefWord]);

  const state: TypingGameState = {
    activeWordIndex,
    activeInputStr,
    typedWords,
    totalKeysPressed,
    correctKeysPressed,
    testActive,
    testComplete,
    wpmLog,
    finalWpmValue,
    finalAccuracyValue
  };

  const actions: TypingGameActions = {
    handleCharTyped,
    handleBackspace,
    handleEnter: handleSpaceKey,
    startTest: () => setTestActive(true),
    finishTest,
    resetTest,
    getRefWord,
    isTestComplete
  };

  return [state, actions];
}
