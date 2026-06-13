"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useTimer } from "@/hooks/useTimer";
import { useCaretPosition } from "@/hooks/useCaretPosition";
import { useWordGeneration, type TypingMode, type Language } from "@/hooks/useWordGeneration";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useAICoach } from "@/hooks/useAICoach";
import { useThemeStorage } from "@/hooks/useLocalStorage";
import { useTypingGame } from "@/hooks/useTypingGame";
import { calculateAccuracy, calculateWPM } from "@/lib/accuracy-calculator";
import { synth } from "@/lib/keyboard-synth";
import { getThemeGradient } from "@/lib/theme-utils";
import type { ThemeId } from "@/lib/theme-utils";

// Components
import { Header } from "@/app/components/Header";
import { TypingExerciseView } from "@/app/components/TypingExerciseView";
import { ResultsBoard } from "@/app/components/ResultsBoard";
import { LeaderboardTable } from "@/app/components/LeaderboardTable";
import { AboutView } from "@/app/components/AboutView";
import { CommandPalette } from "@/app/components/CommandPalette";
import { SplashScreen } from "@/app/components/SplashScreen";

type Tab = "typing" | "leaderboard" | "about";

export default function Home() {
  // STATE
  const [activeTab, setActiveTab] = useState<Tab>("typing");
  const [language, setLanguage] = useState<Language>("english");
  const [appTheme, setAppTheme] = useThemeStorage("fennec-dark");
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");

  // MODE CONFIG
  const [mode, setMode] = useState<TypingMode>("words");
  const [lengthSetting, setLengthSetting] = useState(50);
  const [usePunctuation, setUsePunctuation] = useState(false);
  const [useNumbers, setUseNumbers] = useState(false);

  // UI SETTINGS
  const [caretStyle, setCaretStyle] = useState<"line" | "block" | "underline" | "none">("line");
  const [soundType, setSoundType] = useState<"tactile" | "clicky" | "linear" | "wood" | "none">("tactile");
  const [soundVolume, setSoundVolume] = useState(0.5);

  // CUSTOM HOOKS
  const { words, generateWords } = useWordGeneration();
  const { records, addRecord, clearAllRecords } = useLeaderboard();
  const { coachData, isLoading: coachLoading, requestFeedback } = useAICoach();
  const timer = useTimer({ initialTimeLeft: lengthSetting, mode });
  const [gameState, gameActions] = useTypingGame(words);
  const { caretPos } = useCaretPosition(gameState.activeWordIndex, gameState.activeInputStr, words);

  // FINAL RESULTS STATE
  const [finalWpm, setFinalWpm] = useState(0);
  const [finalAccuracy, setFinalAccuracy] = useState(0);
  const [finalElapsed, setFinalElapsed] = useState(0);
  const [finalWpmLog, setFinalWpmLog] = useState<{ sec: number; wpm: number; acc: number }[]>([]);
  const [isFinalized, setIsFinalized] = useState(false);

  // REFS
  const typingInputRef = useRef<HTMLInputElement | null>(null);
  const wpmLogRef = useRef<{ sec: number; wpm: number; acc: number }[]>([]);

  // SYNC SYNTH SETTINGS
  useEffect(() => {
    synth.volume = soundVolume;
    synth.soundType = soundType;
  }, [soundVolume, soundType]);

  // INITIALIZE TEST
  const initializeTest = useCallback(() => {
    generateWords({
      language,
      mode,
      length: lengthSetting,
      punctuation: usePunctuation,
      numbers: useNumbers
    });

    gameActions.resetTest();
    timer.resetTimer(mode === "time" ? lengthSetting : 30);
    wpmLogRef.current = [];

    // Reset final results
    setFinalWpm(0);
    setFinalAccuracy(0);
    setFinalElapsed(0);
    setFinalWpmLog([]);
    setIsFinalized(false);

    setTimeout(() => {
      typingInputRef.current?.focus();
    }, 50);
  }, [language, mode, lengthSetting, usePunctuation, useNumbers]);

  // ON MOUNT & SETTINGS CHANGE
  useEffect(() => {
    requestAnimationFrame(() => {
      initializeTest();
    });
  }, [language, mode, lengthSetting, usePunctuation, useNumbers]);

  // FINALIZE TEST
  const finalizeTest = useCallback(() => {
    if (isFinalized) return;
    setIsFinalized(true);
    const capturedElapsed = timer.finishTimer();
    const elapsed = Math.max(1, capturedElapsed);

    // Mark game as complete
    gameActions.finishTest(elapsed);

    // Calculate final metrics using captured elapsed time
    const wpm = calculateWPM(gameState.correctKeysPressed, elapsed);
    const acc = calculateAccuracy(gameState.correctKeysPressed, gameState.totalKeysPressed);

    // Store final results in state so they survive timer reset
    setFinalWpm(wpm);
    setFinalAccuracy(acc);
    setFinalElapsed(elapsed);
    setFinalWpmLog([...wpmLogRef.current]);

    // Prepare errors for AI coach
    const errorsList: string[] = [];
    gameState.typedWords.forEach((userWord, wIdx) => {
      const refWord = words[wIdx];
      if (userWord !== refWord) {
        errorsList.push(`Ref: "${refWord}" (Typed: "${userWord}")`);
      }
    });

    // Save to leaderboard
    addRecord({
      wpm,
      accuracy: acc,
      mode: `${mode} ${mode !== "quote" && mode !== "zen" ? lengthSetting : ""}`,
      language,
      date: new Date().toLocaleDateString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    // Request AI coach feedback
    requestFeedback(wpm, acc, elapsed, errorsList, language);
  }, [
    isFinalized,
    gameState.correctKeysPressed,
    gameState.totalKeysPressed,
    gameState.typedWords,
    words,
    mode,
    lengthSetting,
    language,
    timer,
    gameActions,
    addRecord,
    requestFeedback
  ]);

  // AUTO-COMPLETE ON ALL WORDS TYPED OR TIMER RUN OUT
  useEffect(() => {
    // Already finalized, skip
    if (isFinalized) return;

    // Check if test should complete
    const shouldFinalize =
      gameState.testComplete ||
      (mode === "time" && timer.timeLeft === 0 && timer.elapsedSeconds > 0);

    if (shouldFinalize) {
      finalizeTest();
    }
  }, [gameState.testComplete, mode, timer.timeLeft, timer.elapsedSeconds, isFinalized, finalizeTest]);

  // INPUT HANDLER
  const handleInputChange = useCallback(
    (value: string) => {
      if (gameState.testComplete) return;

      // Start timer on first keystroke
      if (!gameState.testActive) {
        timer.startTimer();
      }

      // Delegate to game logic
      gameActions.handleCharTyped(value);
    },
    [gameState.testActive, gameState.testComplete, gameActions, timer]
  );

  // KEYDOWN HANDLER
  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        gameActions.handleBackspace();
      } else if (e.key === "Enter") {
        if (e.altKey) {
          e.preventDefault();
          initializeTest();
        } else {
          // Allow Enter to finish a word just like Space
          gameActions.handleEnter();
        }
      }
    },
    [gameActions, initializeTest]
  );

  // WPM LOG RECORDING
  const prevElapsedRef = useRef(0);
  useEffect(() => {
    if (!gameState.testActive || isFinalized) return;
    if (timer.elapsedSeconds === 0) return;
    // Only log when elapsed actually changes (new second)
    if (timer.elapsedSeconds === prevElapsedRef.current) return;
    prevElapsedRef.current = timer.elapsedSeconds;

    const wpm = calculateWPM(gameState.correctKeysPressed, timer.elapsedSeconds);
    const acc = calculateAccuracy(gameState.correctKeysPressed, gameState.totalKeysPressed);

    wpmLogRef.current.push({
      sec: timer.elapsedSeconds,
      wpm,
      acc
    });
  }, [gameState.testActive, gameState.correctKeysPressed, gameState.totalKeysPressed, timer.elapsedSeconds, isFinalized]);

  // GLOBAL SHORTCUTS
  useEffect(() => {
    const handleShortcuts = (e: KeyboardEvent) => {
      // Escape or Ctrl+Shift+P for command palette
      if (e.key === "Escape" || (e.ctrlKey && e.shiftKey && e.key === "P")) {
        e.preventDefault();
        setShowCommandPalette((prev) => !prev);
      }

      // Alt+Enter for reset
      if (e.key === "Enter" && e.altKey) {
        e.preventDefault();
        initializeTest();
      }
    };

    window.addEventListener("keydown", handleShortcuts);
    return () => window.removeEventListener("keydown", handleShortcuts);
  }, [initializeTest]);

  // COMMAND PALETTE EXECUTION
  const executePaletteCommand = useCallback(
    (command: string, args?: any) => {
      setShowCommandPalette(false);
      setPaletteQuery("");

      if (command === "reset") {
        initializeTest();
      } else if (command === "theme") {
        setAppTheme(args);
      } else if (command === "clear-leaderboard") {
        clearAllRecords();
      }
    },
    [initializeTest, setAppTheme, clearAllRecords]
  );

  // MEMOIZED METRICS
  const currentWPM = useMemo(
    () => calculateWPM(gameState.correctKeysPressed, timer.elapsedSeconds),
    [gameState.correctKeysPressed, timer.elapsedSeconds]
  );

  const currentAccuracy = useMemo(
    () => calculateAccuracy(gameState.correctKeysPressed, gameState.totalKeysPressed),
    [gameState.correctKeysPressed, gameState.totalKeysPressed]
  );

  const timeDisplay = mode === "time" ? `${timer.timeLeft}s` : `${timer.elapsedSeconds}s`;

  // RENDER
  return (
    <div
      className={`min-h-screen bg-background text-on-surface flex flex-col font-sans select-none overflow-x-hidden p-0 m-0 bg-gradient-to-b ${getThemeGradient(appTheme)} transition-all duration-700`}
    >
      <SplashScreen />
      {/* KEYBOARD SHORTCUTS HINT */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 text-[10px] tracking-widest text-on-surface-variant/20">
        <span>PRESS</span>
        <kbd className="bg-surface-container-high px-1 leading-none rounded text-on-surface-variant/40">
          ESC
        </kbd>
        <span>OR</span>
        <kbd className="bg-surface-container-high px-1 leading-none rounded text-on-surface-variant/40">
          CTRL+SHIFT+P
        </kbd>
        <span>FOR SETTINGS SPOTLIGHT</span>
      </div>

      {/* HEADER */}
      <Header
        activeTab={activeTab}
        language={language}
        onTabChange={setActiveTab}
        onLanguageChange={setLanguage}
        onThemeChange={setAppTheme}
        onCommandPaletteOpen={() => setShowCommandPalette(true)}
        currentTheme={appTheme}
        onLogoClick={() => {
          setActiveTab("typing");
          initializeTest();
        }}
      />

      {/* MAIN CONTENT */}
      <main className="flex-grow flex flex-col justify-center items-center max-w-5xl w-full mx-auto px-6 overflow-y-visible relative z-10 py-4">
        {/* TYPING TAB */}
        {activeTab === "typing" && (
          <>
            {!gameState.testComplete ? (
              <TypingExerciseView
                language={language}
                mode={mode}
                lengthSetting={lengthSetting}
                usePunctuation={usePunctuation}
                useNumbers={useNumbers}
                onModeChange={setMode}
                onLengthChange={setLengthSetting}
                onPunctuationToggle={() => setUsePunctuation((p) => !p)}
                onNumbersToggle={() => setUseNumbers((p) => !p)}
                onResetClick={initializeTest}
                words={words}
                gameState={gameState}
                caretPos={caretPos}
                caretStyle={caretStyle}
                inputRef={typingInputRef}
                onInputChange={handleInputChange}
                onInputKeyDown={handleInputKeyDown}
                timeDisplay={timeDisplay}
                currentWPM={currentWPM}
                currentAccuracy={currentAccuracy}
              />
            ) : (
              <ResultsBoard
                language={language}
                wpmValue={finalWpm}
                accuracyValue={finalAccuracy}
                correctKeysPressed={gameState.correctKeysPressed}
                totalKeysPressed={gameState.totalKeysPressed}
                elapsedSeconds={finalElapsed}
                mode={mode}
                lengthSetting={lengthSetting}
                wpmLog={finalWpmLog}
                coachData={coachData}
                coachLoading={coachLoading}
                onRestartClick={initializeTest}
                onLeaderboardClick={() => setActiveTab("leaderboard")}
              />
            )}
          </>
        )}

        {/* LEADERBOARD TAB */}
        {activeTab === "leaderboard" && (
          <LeaderboardTable
            language={language}
            records={records}
            onClearClick={clearAllRecords}
            onStartTestClick={() => {
              setActiveTab("typing");
              initializeTest();
            }}
          />
        )}

        {/* ABOUT TAB */}
        {activeTab === "about" && <AboutView language={language} />}
      </main>

      {/* COMMAND PALETTE */}
      <CommandPalette
        isOpen={showCommandPalette}
        language={language}
        currentTheme={appTheme}
        query={paletteQuery}
        onQueryChange={setPaletteQuery}
        onClose={() => setShowCommandPalette(false)}
        onCommand={executePaletteCommand}
      />
    </div>
  );
}
