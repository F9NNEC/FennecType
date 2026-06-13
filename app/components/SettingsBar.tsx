// Test mode configuration (time/words/quote/zen, punctuation, numbers)

import React from "react";
import {
  AtSign,
  Hash,
  Timer,
  Keyboard,
  Quote,
  Compass
} from "lucide-react";
import { motion } from "motion/react";
import type { Language, TypingMode } from "@/hooks/useWordGeneration";

interface SettingsBarProps {
  language: Language;
  mode: TypingMode;
  lengthSetting: number;
  usePunctuation: boolean;
  useNumbers: boolean;
  onModeChange: (mode: TypingMode) => void;
  onLengthChange: (length: number) => void;
  onPunctuationToggle: () => void;
  onNumbersToggle: () => void;
}

export const SettingsBar: React.FC<SettingsBarProps> = ({
  language,
  mode,
  lengthSetting,
  usePunctuation,
  useNumbers,
  onModeChange,
  onLengthChange,
  onPunctuationToggle,
  onNumbersToggle
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full flex justify-center mb-10"
      id="submodo-bar"
    >
      <div className="glass-surface px-6 py-2 rounded-xl flex flex-wrap items-center justify-center gap-6 border border-outline-variant/10 shadow-lg select-none">
        {/* MOD STRING ADAPTER (PUNCTUATION/NUMBERS) */}
        <div className="flex items-center gap-3 border-r border-outline-variant/15 pr-6">
          <button
            onClick={onPunctuationToggle}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${usePunctuation
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="modifier-punctuation"
          >
            <AtSign className="w-3 h-3" />
            punctuation
          </button>
          <button
            onClick={onNumbersToggle}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${useNumbers
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="modifier-numbers"
          >
            <Hash className="w-3 h-3" />
            numbers
          </button>
        </div>

        {/* CORE SPEED TEST TYPE MODES */}
        <div className="flex items-center gap-3 border-r border-outline-variant/15 pr-6">
          <button
            onClick={() => onModeChange("time")}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${mode === "time"
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="type-time"
          >
            <Timer className="w-3.5 h-3.5" />
            time
          </button>
          <button
            onClick={() => onModeChange("words")}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${mode === "words"
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="type-words"
          >
            <Keyboard className="w-3.5 h-3.5" />
            words
          </button>
          <button
            onClick={() => onModeChange("quote")}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${mode === "quote"
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="type-quote"
          >
            <Quote className="w-3.5 h-3.5" />
            quote
          </button>
          <button
            onClick={() => onModeChange("zen")}
            className={`text-[10px] tracking-widest font-sans uppercase flex items-center gap-1 py-1 px-2 rounded-md transition-all ${mode === "zen"
                ? "bg-primary/10 text-primary font-bold shadow-sm"
                : "text-on-surface-variant/40 hover:text-on-surface"
              }`}
            id="type-zen"
          >
            <Compass className="w-3.5 h-3.5" />
            zen
          </button>
        </div>

        {/* DENSITY / SIZE CONTROLLER */}
        <div className="flex items-center gap-2">
          {mode === "time" && (
            <>
              {[15, 30, 60, 120].map((tSec) => (
                <button
                  key={tSec}
                  onClick={() => onLengthChange(tSec)}
                  className={`text-[11px] font-mono w-8 h-8 rounded-full flex items-center justify-center transition-all ${lengthSetting === tSec
                      ? "bg-primary/15 text-primary font-bold"
                      : "text-on-surface-variant/30 hover:text-on-surface"
                    }`}
                >
                  {tSec}
                </button>
              ))}
            </>
          )}
          {mode === "words" && (
            <>
              {[10, 25, 50, 100].map((wLimit) => (
                <button
                  key={wLimit}
                  onClick={() => onLengthChange(wLimit)}
                  className={`text-[11px] font-mono w-8 h-8 rounded-full flex items-center justify-center transition-all ${lengthSetting === wLimit
                      ? "bg-primary/15 text-primary font-bold"
                      : "text-on-surface-variant/30 hover:text-on-surface"
                    }`}
                >
                  {wLimit}
                </button>
              ))}
            </>
          )}
          {(mode === "quote" || mode === "zen") && (
            <span className="text-[10px] tracking-widest text-[#a38c85]/40 font-mono italic">
              {mode === "quote" ? "DYNAMIC QUOTES LOADED" : "ENDLESS ZEN"}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
