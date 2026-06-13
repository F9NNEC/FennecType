// Header - Top navigation with branding, theme toggle, and language selector

import React, { useCallback } from "react";
import {
  Keyboard,
  Trophy,
  Info,
  SlidersHorizontal,
  Globe,
  Palette
} from "lucide-react";
import type { Language } from "@/hooks/useWordGeneration";
import type { ThemeId } from "@/lib/theme-utils";
import { getNextTheme } from "@/lib/theme-utils";

type Tab = "typing" | "leaderboard" | "about";

interface HeaderProps {
  activeTab: Tab;
  language: Language;
  onTabChange: (tab: Tab) => void;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeId) => void;
  onCommandPaletteOpen: () => void;
  currentTheme: ThemeId;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  language,
  onTabChange,
  onLanguageChange,
  onThemeChange,
  onCommandPaletteOpen,
  currentTheme,
  onLogoClick
}) => {
  const handleThemeCycle = useCallback(() => {
    const nextTheme = getNextTheme(currentTheme);
    onThemeChange(nextTheme);
  }, [currentTheme, onThemeChange]);

  const toggleLanguage = useCallback(() => {
    const nextLang = language === "english" ? "indonesian" : "english";
    onLanguageChange(nextLang);
  }, [language, onLanguageChange]);

  return (
    <header className="w-full">
      <nav className="flex justify-between items-center max-w-5xl mx-auto py-8 px-6">
        {/* BRANDING */}
        <div className="flex items-center gap-6">
          <div
            onClick={onLogoClick}
            className="flex items-center gap-3 cursor-pointer group active:scale-95 transition-all"
            id="brand-logo"
          >
            <div className="p-1 rounded bg-primary-container/10 group-hover:bg-primary-container/20 group-hover:rotate-12 transition-all duration-300 flex items-center justify-center w-10 h-10">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4080 4080" className="text-primary w-9 h-9 fill-current">
                <path d="M1339.9 2039.6c-284.4 569-516.9 1034.7-516.7 1034.9.3.3 50.8-37 176.8-130.9 59.6-44.5 141.8-105.7 201.5-150.1 34.1-25.4 73.5-54.7 87.5-65.1 77.2-57.5 130.5-97.2 231.5-172.4 158.3-117.8 269.1-200.3 296.7-220.9 13-9.7 23.7-18.1 23.8-18.6 0-.6-11.8-10.9-26.2-23s-37.9-31.8-52.3-43.9c-16-13.4-26-22.5-25.9-23.5 0-2.3 231.6-366.1 232.9-366.1.6 0 18.8 15 40.5 33.2 56.2 47.2 192.6 161.7 257.1 215.8 13.4 11.2 50.7 42.5 82.9 69.5s78.1 65.5 102 85.5c58.8 49.2 81.2 68 83.1 69.6 1.3 1.2 12.2-6.6 83.1-59.4 135.9-101.1 212.9-158.4 308-229.2 49.8-37.1 107.9-80.3 128.9-96 201.9-150.3 202.9-151 202.9-151.8 0-.4-37.5-21.8-83.3-47.7-45.7-25.8-96-54.2-111.7-63.1s-66.5-37.6-113-63.9-96.2-54.4-110.5-62.5-75.7-42.9-136.5-77.2c-60.8-34.4-204.8-115.8-320-181s-240.5-136.1-278.5-157.5c-37.9-21.5-105-59.4-149-84.3s-83.9-47.4-88.6-50.1c-4.8-2.7-8.9-4.9-9.2-4.9s-233.3 465.6-517.8 1034.6" />
              </svg>
            </div>
            <h1 className="font-sans font-semibold text-2xl tracking-tight text-on-surface group-hover:text-primary transition-colors">
              FennecType
            </h1>
          </div>

          {/* NAVIGATION TABS */}
          <div className="hidden md:flex items-center gap-4 ml-6">
            <button
              onClick={() => onTabChange("typing")}
              className={`font-sans tracking-wide text-xs px-2 py-1.5 flex items-center gap-2 transition-all rounded hover:bg-surface-container-low ${activeTab === "typing"
                ? "font-semibold text-primary border-b-2 border-primary"
                : "text-on-surface-variant/60"
                }`}
              id="tab-typing"
            >
              <Keyboard className="w-3.5 h-3.5" />
              {language === "indonesian" ? "MENGETIK" : "TYPING"}
            </button>
            <button
              onClick={() => onTabChange("leaderboard")}
              className={`font-sans tracking-wide text-xs px-2 py-1.5 flex items-center gap-2 transition-all rounded hover:bg-surface-container-low ${activeTab === "leaderboard"
                ? "font-semibold text-primary border-b-2 border-primary"
                : "text-on-surface-variant/60"
                }`}
              id="tab-leaderboard"
            >
              <Trophy className="w-3.5 h-3.5" />
              {language === "indonesian" ? "LEADERBOARD" : "LEADERBOARD"}
            </button>
            <button
              onClick={() => onTabChange("about")}
              className={`font-sans tracking-wide text-xs px-2 py-1.5 flex items-center gap-2 transition-all rounded hover:bg-surface-container-low ${activeTab === "about"
                ? "font-semibold text-primary border-b-2 border-primary"
                : "text-on-surface-variant/60"
                }`}
              id="tab-about"
            >
              <Info className="w-3.5 h-3.5" />
              {language === "indonesian" ? "TENTANG" : "ABOUT"}
            </button>
          </div>
        </div>

        {/* UTILITY BUTTONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={onCommandPaletteOpen}
            className="p-2 text-on-surface-variant/50 hover:text-primary transition-colors rounded hover:bg-surface-container-low"
            title="Shortcut Palette"
            id="btn-shortcut-palette"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
          <button
            onClick={toggleLanguage}
            className="p-2 text-on-surface-variant/50 hover:text-primary transition-colors rounded hover:bg-surface-container-low flex items-center gap-1 text-xs"
            title="Change Language"
            id="btn-language"
          >
            <Globe className="w-5 h-5 text-primary" />
            <span className="hidden sm:inline uppercase text-[10px] tracking-widest font-mono text-on-surface-variant/40">
              {language}
            </span>
          </button>
          <div className="h-6 w-[1px] bg-outline-variant/20 hidden sm:block"></div>
          <button
            onClick={handleThemeCycle}
            className="p-2 text-on-surface-variant/50 hover:text-primary transition-colors rounded hover:bg-surface-container-low flex items-center gap-1.5"
            id="btn-theme"
            title="Cycle Theme"
          >
            <Palette className="w-5 h-5" />
          </button>
        </div>
      </nav>
    </header>
  );
};
