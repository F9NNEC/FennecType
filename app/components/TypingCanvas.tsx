// Render typing words dengan character-level styling

import React, { useMemo } from "react";

interface TypingCanvasProps {
  words: string[];
  typedWords: string[];
  activeWordIndex: number;
  activeInputStr: string;
  canvasRef: React.RefObject<HTMLDivElement | null>;
}

const TypingCanvasComponent: React.FC<TypingCanvasProps> = ({
  words,
  typedWords,
  activeWordIndex,
  activeInputStr,
  canvasRef
}) => {
  // Memoize character rendering untuk avoid re-rendering semua characters
  const renderedWords = useMemo(() => {
    return words.map((word, wIdx) => {
      const typedWord = typedWords[wIdx];
      const isActive = wIdx === activeWordIndex;
      let hasErrors = false;

      // Compute error flags for past completed words
      if (typedWord !== undefined && typedWord !== word) {
        hasErrors = true;
      }

      return (
        <div
          key={wIdx}
          className={`flex relative transition-all duration-300 ${hasErrors ? "border-b border-error/50 pb-0.5" : ""
            }`}
          id={`word-wrapper-${wIdx}`}
        >
          {/* Character-level rendering */}
          {word.split("").map((char, cIdx) => {
            let charStatusClass = "text-outline-variant/60"; // untyped base

            if (isActive) {
              // Currently active word
              if (cIdx < activeInputStr.length) {
                hasErrors = activeInputStr[cIdx] !== char;
                charStatusClass =
                  activeInputStr[cIdx] === char
                    ? "text-on-surface font-medium text-stroke-active"
                    : "text-error font-medium border-b-2 border-error";
              }
            } else if (typedWord !== undefined) {
              // Completed words
              if (cIdx < typedWord.length) {
                charStatusClass =
                  typedWord[cIdx] === char
                    ? "text-on-surface-variant/70"
                    : "text-error font-medium border-b border-error/70";
              } else {
                // Missed letters
                charStatusClass = "text-error/35 italic";
              }
            }

            return (
              <span
                key={cIdx}
                id={`char-${wIdx}-${cIdx}`}
                className={`transition-colors duration-200 ${charStatusClass}`}
              >
                {char}
              </span>
            );
          })}

          {/* Extra characters if user types beyond word length */}
          {isActive && activeInputStr.length > word.length && (
            activeInputStr.slice(word.length).split("").map((extraChar, xIdx) => (
              <span
                key={xIdx}
                id={`extra-${wIdx}-${word.length + xIdx}`}
                className="text-error font-bold border-b-2 border-error text-sm opacity-90 animate-fade-in"
              >
                {extraChar}
              </span>
            ))
          )}

          {/* Space target untuk caret positioning */}
          <span
            id={`space-${wIdx}`}
            className="w-[1px] inline-block opacity-0 select-none"
          >
            &nbsp;
          </span>
        </div>
      );
    });
  }, [words, typedWords, activeWordIndex, activeInputStr]);

  return (
    <div
      id="typing-canvas"
      ref={canvasRef}
      className="font-mono text-xl md:text-[25px] leading-relaxed select-none relative w-full text-outline-variant flex flex-wrap gap-x-[12px] gap-y-4 max-h-[180px] overflow-hidden py-1 pr-6"
    >
      {renderedWords}
    </div>
  );
};

export const TypingCanvas = React.memo(TypingCanvasComponent);
