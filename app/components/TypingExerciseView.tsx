//Main typing exercise container Combines canvas, input, caret, and live stats

import React, { useRef } from "react";
import { AnimatePresence } from "motion/react";
import { RotateCcw } from "lucide-react";
import { SettingsBar } from "./SettingsBar";
import { LiveStats } from "./LiveStats";
import { TypingCanvas } from "./TypingCanvas";
import { TypingInput } from "./TypingInput";
import { Caret } from "./Caret";
import type { Language, TypingMode } from "@/hooks/useWordGeneration";
import type { TypingGameState } from "@/hooks/useTypingGame";
import type { CaretPosition } from "@/hooks/useCaretPosition";
import type { CaretStyle } from "./Caret";

interface TypingExerciseViewProps {
  language: Language;
  mode: TypingMode;
  lengthSetting: number;
  usePunctuation: boolean;
  useNumbers: boolean;
  onModeChange: (mode: TypingMode) => void;
  onLengthChange: (length: number) => void;
  onPunctuationToggle: () => void;
  onNumbersToggle: () => void;
  onResetClick: () => void;
  words: string[];
  gameState: TypingGameState;
  caretPos: CaretPosition;
  caretStyle: CaretStyle;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onInputChange: (value: string) => void;
  onInputKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  timeDisplay: string;
  currentWPM: number;
  currentAccuracy: number;
}

export const TypingExerciseView: React.FC<TypingExerciseViewProps> = React.memo(({
  language,
  mode,
  lengthSetting,
  usePunctuation,
  useNumbers,
  onModeChange,
  onLengthChange,
  onPunctuationToggle,
  onNumbersToggle,
  onResetClick,
  words,
  gameState,
  caretPos,
  caretStyle,
  inputRef,
  onInputChange,
  onInputKeyDown,
  timeDisplay,
  currentWPM,
  currentAccuracy
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full h-full flex flex-col items-center">
      {/* SETTINGS BAR */}
      <AnimatePresence mode="wait">
        {!gameState.testActive && !gameState.testComplete && (
          <SettingsBar
            language={language}
            mode={mode}
            lengthSetting={lengthSetting}
            usePunctuation={usePunctuation}
            useNumbers={useNumbers}
            onModeChange={onModeChange}
            onLengthChange={onLengthChange}
            onPunctuationToggle={onPunctuationToggle}
            onNumbersToggle={onNumbersToggle}
          />
        )}
      </AnimatePresence>

      {/* LIVE STATS */}
      <AnimatePresence>
        {gameState.testActive && !gameState.testComplete && (
          <LiveStats
            timeDisplay={timeDisplay}
            currentWPM={currentWPM}
            currentAccuracy={currentAccuracy}
            progress={{
              current: gameState.activeWordIndex,
              total: words.length,
              label: language === "indonesian" ? "kata" : "words"
            }}
          />
        )}
      </AnimatePresence>

      {/* ACTIVE TEST CONTAINER */}
      {!gameState.testComplete && (
        <div
          onClick={() => inputRef.current?.focus()}
          className="w-full max-w-4xl flex flex-col justify-center min-h-[220px] focus-within:ring-0 select-none outline-none relative mt-4 cursor-text"
          id="active-test-container"
        >
          {/* Caret */}
          <Caret position={caretPos} style={caretStyle} />

          {/* Typing Canvas */}
          <TypingCanvas
            words={words}
            typedWords={gameState.typedWords}
            activeWordIndex={gameState.activeWordIndex}
            activeInputStr={gameState.activeInputStr}
            canvasRef={canvasRef}
          />

          {/* Hidden Input */}
          <TypingInput
            ref={inputRef}
            value={gameState.activeInputStr}
            onChange={onInputChange}
            onKeyDown={onInputKeyDown}
            disabled={gameState.testComplete}
          />
        </div>
      )}

      {/* RESET BUTTON */}
      {!gameState.testComplete && (
        <div className="mt-14 flex flex-col items-center gap-4 select-none">
          <button
            onClick={onResetClick}
            title="Restart typing run"
            className="p-3 bg-surface-container/60 hover:bg-surface-container border border-outline-variant/10 rounded-full text-on-surface-variant/40 hover:text-primary hover:rotate-180 transition-all duration-500 hover:shadow-md"
            id="btn-keyboard-reset-midtest"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
          <div className="hidden sm:flex flex-col items-center gap-1 font-mono text-[9px] tracking-widest text-[#a38c85]/30">
            <div className="flex items-center gap-2">
              <span className="bg-surface-variant/30 text-on-surface-variant/65 px-1.5 py-0.5 rounded">
                alt
              </span>
              <span>+</span>
              <span className="bg-surface-variant/30 text-on-surface-variant/65 px-1.5 py-0.5 rounded">
                enter
              </span>
              <span className="uppercase">- restart test</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
