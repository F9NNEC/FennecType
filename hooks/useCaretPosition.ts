// Manage caret/cursor position calculation

import { useState, useCallback, useRef, useEffect, useMemo } from "react";

export interface CaretPosition {
  left: number;
  top: number;
  height: number;
}

export function useCaretPosition(
  activeWordIndex: number,
  activeInputStr: string,
  words: string[]
) {
  const [caretPos, setCaretPos] = useState<CaretPosition>({
    left: 0,
    top: 4,
    height: 32
  });

  // Cache element references untuk avoid repeated DOM queries
  const elementCacheRef = useRef<Map<string, HTMLElement>>(new Map());

  // Get element by ID with caching
  const getCachedElement = useCallback((id: string): HTMLElement | null => {
    if (elementCacheRef.current.has(id)) {
      return elementCacheRef.current.get(id) || null;
    }

    const el = document.getElementById(id);
    if (el) {
      elementCacheRef.current.set(id, el);
    }
    return el;
  }, []);

  // Clear element cache (call when word list changes)
  const clearCache = useCallback(() => {
    elementCacheRef.current.clear();
  }, []);

  // Update caret position based on current word index and input
  const updateCaretPosition = useCallback(() => {
    if (typeof document === "undefined") return;

    const currentWord = words[activeWordIndex] || "";
    let targetId: string | null = null;

    // Determine target element ID
    if (activeInputStr.length < currentWord.length) {
      targetId = `char-${activeWordIndex}-${activeInputStr.length}`;
    } else if (activeInputStr.length === currentWord.length) {
      targetId = `space-${activeWordIndex}`;
    } else {
      targetId = `extra-${activeWordIndex}-${activeInputStr.length - 1}`;
    }

    const targetEl = targetId ? getCachedElement(targetId) : null;
    const containerEl = getCachedElement("active-test-container");
    const canvasEl = getCachedElement("typing-canvas");
    const activeWordWrapper = getCachedElement(`word-wrapper-${activeWordIndex}`);

    // Auto-scroll the canvas so the active word is always visible (keep it around the 2nd line)
    if (canvasEl && activeWordWrapper) {
      const wrapperTop = activeWordWrapper.offsetTop;
      if (wrapperTop > 60) {
        canvasEl.scrollTop = wrapperTop - 56;
      } else {
        canvasEl.scrollTop = 0;
      }
    }

    if (targetEl && containerEl) {
      const targetRect = targetEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();

      setCaretPos({
        left: targetRect.left - containerRect.left,
        top: targetRect.top - containerRect.top + 4,
        height: targetRect.height || 32
      });
    }
  }, [activeWordIndex, activeInputStr, words, getCachedElement]);

  // Update cursor (memoized)
  useEffect(() => {
    requestAnimationFrame(() => {
      updateCaretPosition();
    });
  }, [activeWordIndex, activeInputStr, updateCaretPosition]);

  // Clear cache (new test)
  useEffect(() => {
    clearCache();
  }, [words.length, clearCache]);

  return {
    caretPos,
    updateCaretPosition,
    clearCache
  };
}
