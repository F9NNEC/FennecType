//Hidden input element that capture keyboard events

import React, { forwardRef, useCallback } from "react";

interface TypingInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export const TypingInput = React.memo(
  forwardRef<HTMLInputElement | null, TypingInputProps>(
    ({ value, onChange, onKeyDown, disabled = false }, ref) => {
      const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
          if (!disabled) {
            onChange(e.target.value);
          }
        },
        [onChange, disabled]
      );

      const handleKeyDown = useCallback(
        (e: React.KeyboardEvent<HTMLInputElement>) => {
          if (!disabled && onKeyDown) {
            onKeyDown(e);
          }
        },
        [onKeyDown, disabled]
      );

      return (
        <input
          autoFocus
          ref={ref}
          id="typing-input"
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 w-full h-full opacity-0 cursor-default select-none focus:outline-none focus:ring-0 bg-transparent caret-transparent z-0"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          disabled={disabled}
        />
      );
    }
  )
);

TypingInput.displayName = "TypingInput";
