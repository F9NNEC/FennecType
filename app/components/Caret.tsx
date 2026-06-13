// Cursor/Caret visual indicator

import React from "react";
import type { CaretPosition } from "@/hooks/useCaretPosition";

export type CaretStyle = "line" | "block" | "underline" | "none";

interface CaretProps {
  position: CaretPosition;
  style: CaretStyle;
}

export const Caret: React.FC<CaretProps> = React.memo(({ position, style }) => {
  if (style === "none") {
    return null;
  }

  const baseClasses = "absolute bg-primary rounded pointer-events-none transition-all duration-100 ease-out z-20";

  let styleClasses = "";
  let customStyle: React.CSSProperties = {
    left: `${position.left}px`,
    top: `${position.top}px`
  };

  switch (style) {
    case "block":
      styleClasses = "w-[12px] opacity-40";
      customStyle.height = `${position.height}px`;
      break;
    case "underline":
      styleClasses = "w-[14px] h-[3px] mt-7";
      break;
    case "line":
    default:
      styleClasses = "w-[2px] animate-caret-pulse text-glow";
      customStyle.height = `${position.height}px`;
      break;
  }

  return (
    <div
      id="caret"
      className={`${baseClasses} ${styleClasses}`}
      style={customStyle}
    />
  );
});
