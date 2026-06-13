// Command/Settings spotlight search interface

import React, { useMemo, useCallback } from "react";
import { Terminal, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Language } from "@/hooks/useWordGeneration";
import type { ThemeId } from "@/lib/theme-utils";
import { getAllThemes } from "@/lib/theme-utils";

interface CommandPaletteProps {
  isOpen: boolean;
  language: Language;
  currentTheme: ThemeId;
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  onCommand: (command: string, args?: any) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  language,
  currentTheme,
  query,
  onQueryChange,
  onClose,
  onCommand
}) => {
  const themes = getAllThemes();

  const filteredThemes = useMemo(() => {
    return themes.filter((t) =>
      t.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, themes]);

  const handleThemeSelect = useCallback(
    (themeId: ThemeId) => {
      onCommand("theme", themeId);
    },
    [onCommand]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-surface border border-outline-variant/25 rounded-2xl max-w-lg w-full overflow-hidden bento-shadow"
          >
            {/* HEADER */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-outline-variant/10">
              <Terminal className="w-4 h-4 text-primary" />
              <input
                type="text"
                autoFocus
                placeholder={
                  language === "indonesian"
                    ? "Ketikkan perintah atau nama tema..."
                    : "Search commands and themes..."
                }
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                className="bg-transparent border-none text-sm text-on-surface placeholder-on-surface-variant/30 focus:outline-none focus:ring-0 flex-grow py-1 font-mono"
              />
              <button
                onClick={onClose}
                className="text-on-surface-variant/40 hover:text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* CONTENT */}
            <div className="max-h-[280px] overflow-y-auto p-2 font-mono text-xs text-on-surface-variant/80">
              {/* QUICK ACTIONS */}
              <div className="text-[9px] tracking-widest text-[#a38c85]/40 uppercase font-bold p-2">
                {language === "indonesian" ? "TINDAKAN CEPAT" : "QUICK ACTIONS"}
              </div>

              <div
                onClick={() => onCommand("reset")}
                className="flex justify-between items-center p-2 rounded-lg hover:bg-primary-container/10 hover:text-primary cursor-pointer transition-colors"
              >
                <span>&gt; reset test</span>
                <span className="text-[9px] bg-surface-container px-1 py-0.5 rounded text-on-surface-variant/40">
                  ALT+ENTER
                </span>
              </div>

              {/* THEMES */}
              <div className="text-[9px] tracking-widest text-[#a38c85]/40 uppercase font-bold p-2 mt-2">
                {language === "indonesian" ? "GANTI TEMA ESTETIK" : "ESTHETIC MOTIF THEMES"}
              </div>
              {filteredThemes.map((theme) => (
                <div
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme.id)}
                  className="flex justify-between items-center p-2 rounded-lg hover:bg-primary-container/10 hover:text-primary cursor-pointer transition-colors"
                >
                  <span>&gt; theme: {theme.name}</span>
                  {currentTheme === theme.id && (
                    <span className="text-[9px] text-primary">active</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
