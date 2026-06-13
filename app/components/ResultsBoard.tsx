//Display typing test results, stats, WPM graph, AI coach feedback

import React from "react";
import {
  Sparkles,
  SlidersHorizontal,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Trophy,
  Terminal
} from "lucide-react";
import type { Language } from "@/hooks/useWordGeneration";
import type { CoachResponse } from "@/hooks/useAICoach";

interface ResultsBoardProps {
  language: Language;
  wpmValue: number;
  accuracyValue: number;
  correctKeysPressed: number;
  totalKeysPressed: number;
  elapsedSeconds: number;
  mode: string;
  lengthSetting: number;
  wpmLog: { sec: number; wpm: number; acc: number }[];
  coachData: CoachResponse | null;
  coachLoading: boolean;
  onRestartClick: () => void;
  onLeaderboardClick: () => void;
}

export const ResultsBoard: React.FC<ResultsBoardProps> = ({
  language,
  wpmValue,
  accuracyValue,
  correctKeysPressed,
  totalKeysPressed,
  elapsedSeconds,
  mode,
  lengthSetting,
  wpmLog,
  coachData,
  coachLoading,
  onRestartClick,
  onLeaderboardClick
}) => {
  return (
    <div className="w-full max-w-4xl flex flex-col items-center animate-fade-in select-none">
      {/* PERFORMANCE GRID SLOTS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full mb-8">
        {/* WPM SLOT */}
        <div className="bg-surface-container/40 border border-outline-variant/10 rounded-2xl p-6 flex flex-col justify-center items-center backdrop-blur-sm relative overflow-hidden bento-shadow">
          <div className="absolute top-2 right-2 bg-primary/10 rounded-full p-1">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-[10px] tracking-widest text-[#a38c85]/55 uppercase font-medium">
            {language === "indonesian" ? "KECEPATAN NET" : "NET SPEED"}
          </span>
          <h2 className="text-[52px] font-mono text-primary font-bold tracking-tight mt-1 mb-1">
            {wpmValue}
          </h2>
          <span className="text-xs text-on-surface-variant/40 font-mono">WPM</span>
        </div>

        {/* ACCURACY SLOT */}
        <div className="bg-surface-container/40 border border-outline-variant/10 rounded-2xl p-6 flex flex-col justify-center items-center backdrop-blur-sm bento-shadow">
          <span className="text-[10px] tracking-widest text-[#a38c85]/55 uppercase font-medium">
            {language === "indonesian" ? "AKURASI RAW" : "RAW ACCURACY"}
          </span>
          <h1 className="text-[52px] font-mono text-[#d1c4bc] font-bold tracking-tight mt-1 mb-1">
            {accuracyValue}%
          </h1>
          <span className="text-xs text-on-surface-variant/40 font-mono">
            {correctKeysPressed} / {totalKeysPressed}{" "}
            {language === "indonesian" ? "ketukan" : "clicks"}
          </span>
        </div>

        {/* DURATION SLOT */}
        <div className="bg-surface-container/40 border border-outline-variant/10 rounded-2xl p-6 flex flex-col justify-center items-center backdrop-blur-sm bento-shadow">
          <span className="text-[10px] tracking-widest text-[#a38c85]/55 uppercase font-medium">
            {language === "indonesian" ? "DURASI UJI" : "TEST DURATION"}
          </span>
          <h1 className="text-[52px] font-mono text-on-surface font-semibold tracking-tight mt-1 mb-1">
            {elapsedSeconds}s
          </h1>
          <span className="text-xs text-on-surface-variant/40 font-mono uppercase">
            {language === "indonesian" ? "Detik Berlalu" : "Seconds Elapsed"}
          </span>
        </div>

        {/* TEST SETUP SLOT */}
        <div className="bg-surface-container/40 border border-outline-variant/10 rounded-2xl p-6 flex flex-col justify-center items-center backdrop-blur-sm text-center bento-shadow">
          <span className="text-[10px] tracking-widest text-[#a38c85]/55 uppercase font-medium">
            {language === "indonesian" ? "KATEGORI TEST" : "TEST SETUP"}
          </span>
          <div className="text-2xl font-semibold capitalize font-sans text-secondary mt-2 mb-1">
            {mode}
          </div>
          <span className="text-[11px] text-on-surface-variant/50 font-mono uppercase tracking-widest">
            {language} • {mode === "words" ? `${lengthSetting} words` : mode === "time" ? `${lengthSetting}s` : "custom"}
          </span>
        </div>
      </div>

      {/* WPM GRAPH */}
      <div className="bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-6 w-full mb-8 relative bento-shadow overflow-hidden">
        <div className="text-[10px] tracking-widest text-[#a38c85]/50 uppercase font-medium font-mono mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
          {language === "indonesian"
            ? "GRAFIK PERFORMA PER DETIK (WPM & AKURASI)"
            : "PER-SECOND PERFORMANCE GRAPH (WPM & ACC)"}
        </div>

        {wpmLog.length > 1 ? (
          <div className="w-full h-[180px] mt-2 relative">
            <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="gradient-wpm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffb59e" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ffb59e" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#55433d" strokeWidth="0.25" strokeDasharray="3,3" />
              <line x1="0" y1="55" x2="500" y2="55" stroke="#55433d" strokeWidth="0.25" strokeDasharray="3,3" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#55433d" strokeWidth="0.25" strokeDasharray="3,3" />

              {(() => {
                const maxWpm = Math.max(...wpmLog.map((d) => d.wpm), 40);
                const stepX = 500 / (wpmLog.length - 1);
                const points = wpmLog.map((d, i) => {
                  const x = i * stepX;
                  const y = 90 - (d.wpm / maxWpm) * 75;
                  return { x, y, val: d.wpm };
                });

                const pathD = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");
                const areaD = `${pathD} L ${points[points.length - 1].x} 95 L ${points[0].x} 95 Z`;

                return (
                  <>
                    <path d={areaD} fill="url(#gradient-wpm)" />
                    <path d={pathD} fill="none" stroke="#ffb59e" strokeWidth="2.2" strokeLinecap="round" />
                    {points.map((p, pIdx) => (
                      <g key={pIdx}>
                        <circle cx={p.x} cy={p.y} r="2.5" fill="#110d0c" stroke="#ffb59e" strokeWidth="1.5" />
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>
            <div className="flex justify-between font-mono text-[9px] text-[#a38c85]/40 mt-1.5 px-1">
              <span>START</span>
              <span>DURATION PROGRESSION</span>
              <span>{elapsedSeconds}s</span>
            </div>
          </div>
        ) : (
          <div className="h-[140px] flex items-center justify-center text-xs text-on-surface-variant/40 italic">
            {language === "indonesian"
              ? "Data grafik tidak cukup untuk durasi kurang dari 2 detik."
              : "Insufficient data points to plot graph for short tests (less than 2s)."}
          </div>
        )}
      </div>

      {/* AI COACH */}
      <div className="w-full bg-gradient-to-r from-surface-container/60 to-surface-container-high/50 border border-outline-variant/15 rounded-2xl p-6 relative bento-shadow mb-8 overflow-hidden">
        <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-outline-variant/10 pb-4 mb-4">
          <div className="flex items-center gap-2 mb-2 sm:mb-0">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <h3 className="font-sans font-semibold text-lg text-on-surface">
              {language === "indonesian" ? "Saran Pelatih AI Fennec" : "Fennec AI Typing Coach"}
            </h3>
          </div>
          {coachData && (
            <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] tracking-widest font-mono font-bold uppercase rounded px-2.5 py-1">
              RANK: {coachData.rankTitle}
            </span>
          )}
        </div>

        {coachLoading ? (
          <div className="py-12 flex flex-col items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
            <span className="font-mono text-xs text-on-surface-variant/50 tracking-widest">
              {language === "indonesian"
                ? "MELAKUKAN ANALISIS AI TERHADAP KETUKAN JARI..."
                : "LAUNCHING AI ANALYTIC COACH ON KEYSTROKES..."}
            </span>
          </div>
        ) : coachData ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 pr-0 md:pr-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-secondary uppercase mb-2">
                <CheckCircle className="w-3.5 h-3.5" />
                {language === "indonesian" ? "Evaluasi Mekanik" : "Keystroke Evaluation"}
                <span className="text-on-surface-variant/40">•</span>
                <span className="text-primary">{coachData.speedCategory}</span>
              </div>
              <p className="font-sans text-sm text-on-surface-variant/80 leading-relaxed">
                {coachData.evaluation}
              </p>
            </div>

            <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-outline-variant/10 pt-4 md:pt-0 pl-0 md:pl-6 flex flex-col justify-between">
              <div className="text-xs font-mono font-semibold text-secondary uppercase mb-3 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" />
                {language === "indonesian" ? "3 Tips Latihan Taktis" : "3 Keystroke Action Tips"}
              </div>
              <ul className="space-y-2">
                {coachData.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-sans text-on-surface-variant/75">
                    <span className="font-mono text-primary font-bold bg-primary/5 rounded w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="py-6 flex flex-col items-center justify-center text-center">
            <AlertTriangle className="w-10 h-10 text-on-surface-variant/30 mb-2" />
            <p className="text-sm text-on-surface-variant/50 max-w-md">
              {language === "indonesian"
                ? "Gagal mengambil rekomendasi kepelatihan AI. Silakan coba uji kembali."
                : "AI coaching diagnostics unavailable. Rerun the test to re-probe diagnostics."}
            </p>
          </div>
        )}
      </div>

      {/* CONTROL BUTTONS */}
      <div className="flex flex-wrap justify-center items-center gap-4 mt-2">
        <button
          onClick={onRestartClick}
          className="px-6 py-3 bg-primary text-on-primary font-bold tracking-wide font-sans text-sm rounded-xl hover:bg-primary-container transition-all flex items-center gap-2 active:scale-95 shadow-lg"
          id="btn-restart-results"
        >
          <RotateCcw className="w-4 h-4" />
          {language === "indonesian" ? "UJI SEKARANG" : "TEST AGAIN"} (TAB + ENTER)
        </button>
        <button
          onClick={onLeaderboardClick}
          className="px-5 py-3 bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high hover:border-primary/20 text-on-surface font-semibold text-sm rounded-xl transition-all flex items-center gap-2 active:scale-95"
          id="btn-leaderboard-results"
        >
          <Trophy className="w-4 h-4 text-primary" />
          {language === "indonesian" ? "LEADERBOARD LOKAL" : "LOCAL LEADERBOARD"}
        </button>
      </div>
    </div>
  );
};
