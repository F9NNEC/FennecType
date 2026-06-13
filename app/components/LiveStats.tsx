// Display WPM, Accuracy, dan Progress during active test

import React from "react";
import { Timer } from "lucide-react";
import type { Language } from "@/hooks/useWordGeneration";

interface LiveStatsProps {
  timeDisplay: string; // "30s" or "45s" depending on mode
  currentWPM: number;
  currentAccuracy: number;
  progress: {
    current: number;
    total: number;
    label: string; // "words" or "kata"
  };
}

export const LiveStats: React.FC<LiveStatsProps> = React.memo(({
  timeDisplay,
  currentWPM,
  currentAccuracy,
  progress
}) => {
  return (
    <div
      id="live-stats-bar"
      className="w-full flex justify-between max-w-4xl text-on-surface mb-6 font-mono px-4 select-none"
    >
      {/* Time Display */}
      <div className="flex items-center gap-2 text-primary text-xl active-glow animate-pulse">
        <Timer className="w-5 h-5 text-primary" />
        <span>{timeDisplay}</span>
      </div>

      {/* Metrics */}
      <div className="flex gap-8 text-on-surface-variant/40 text-sm">
        <div>
          <span>WPM: </span>
          <span className="text-on-surface font-semibold">{currentWPM}</span>
        </div>
        <div>
          <span>ACC: </span>
          <span className="text-on-surface font-semibold">{currentAccuracy}%</span>
        </div>
        <div>
          <span>PROGRESS: </span>
          <span className="text-on-surface font-semibold">
            {progress.current}/{progress.total} {progress.label}
          </span>
        </div>
      </div>
    </div>
  );
});
