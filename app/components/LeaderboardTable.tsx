// Display typing test records history

import React from "react";
import { Trophy, Keyboard } from "lucide-react";
import type { Language } from "@/hooks/useWordGeneration";
import type { RunRecord } from "@/hooks/useLeaderboard";

interface LeaderboardTableProps {
  language: Language;
  records: RunRecord[];
  onClearClick: () => void;
  onStartTestClick: () => void;
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  language,
  records,
  onClearClick,
  onStartTestClick
}) => {
  return (
    <div className="w-full max-w-3xl bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl select-none animate-fade-in">
      <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-primary" />
          <h2 className="font-sans font-bold text-xl text-on-surface">
            {language === "indonesian" ? "Peringkat Bersejarah Lokal" : "Historical Run Leaderboard"}
          </h2>
        </div>
        <button
          onClick={onClearClick}
          className="text-[10px] tracking-widest uppercase font-mono bg-error/15 text-error px-2.5 py-1.5 rounded border border-error/20 hover:bg-error/30 transition-all"
          id="btn-clear-db"
        >
          {language === "indonesian" ? "BERSIHKAN SEMUA" : "RESET RUNS HISTORY"}
        </button>
      </div>

      {records.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/10 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/40">
                <th className="py-3 px-4 text-center">No</th>
                <th className="py-3 px-4">Velocity</th>
                <th className="py-3 px-4">Accuracy</th>
                <th className="py-3 px-4">Configurations</th>
                <th className="py-3 px-4 text-right">Date Completed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {records.map((item, index) => (
                <tr
                  key={item.id}
                  className="font-mono text-xs hover:bg-surface-container-low/30 transition-all group"
                >
                  <td className="py-3.5 px-4 text-center font-bold text-[#a38c85]/40 group-hover:text-primary transition-colors">
                    {index + 1}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-primary text-sm flex items-center gap-1.5">
                    <span>{item.wpm}</span>
                    <span className="text-[10px] text-on-surface-variant/40 font-normal lowercase">
                      wpm
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#eae1dd] font-medium">{item.accuracy}%</td>
                  <td className="py-3.5 px-4 text-on-surface-variant/70 capitalize text-[10px] tracking-wide">
                    {item.mode} ({item.language})
                  </td>
                  <td className="py-3.5 px-4 text-right text-on-surface-variant/40 text-[11px]">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <Keyboard className="w-12 h-12 text-[#a38c85]/20 mb-4" />
          <h3 className="text-secondary font-semibold text-lg mb-1">
            {language === "indonesian" ? "Leaderboard Masih Kosong" : "Zero active scores registered"}
          </h3>
          <p className="text-xs text-on-surface-variant/40 max-w-xs mb-6">
            {language === "indonesian"
              ? "Selesaikan uji ketik pertama Anda untuk mengunci posisi di dashboard peringkat lokal."
              : "Complete your first typing performance score test to register ranking entries here."}
          </p>
          <button
            onClick={onStartTestClick}
            className="px-5 py-2.5 bg-primary text-on-primary font-bold text-xs tracking-wider rounded-lg hover:bg-primary-container transition-all active:scale-95"
          >
            {language === "indonesian" ? "MULAI MENGETIK" : "START FIRST SPEED TEST"}
          </button>
        </div>
      )}
    </div>
  );
};
