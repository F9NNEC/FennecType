export interface AccuracyMetrics {
  correctChars: number;
  totalKeystrokes: number;
  accuracy: number;
}

export function calculateAccuracy(
  correctChars: number,
  totalKeystrokes: number
): number {
  if (totalKeystrokes === 0) return 100;

  // Formula: (correct / total) * 100, capped at 100%
  const accuracy = (correctChars / totalKeystrokes) * 100;
  return Math.min(100, Math.round(accuracy));
}

export function calculateWPM(
  correctChars: number,
  elapsedSeconds: number
): number {
  if (elapsedSeconds === 0) return 0;

  const elapsedMinutes = elapsedSeconds / 60;
  const words = correctChars / 5;
  return Math.round(words / elapsedMinutes);
}

export function validateMetrics(
  metrics: AccuracyMetrics
): { valid: boolean; message?: string } {
  if (metrics.correctChars > metrics.totalKeystrokes) {
    return {
      valid: false,
      message: "Correct chars cannot exceed total keystrokes"
    };
  }

  if (metrics.correctChars < 0 || metrics.totalKeystrokes < 0) {
    return {
      valid: false,
      message: "Metrics cannot be negative"
    };
  }

  if (metrics.accuracy > 100) {
    return {
      valid: false,
      message: "Accuracy cannot exceed 100%"
    };
  }

  return { valid: true };
}
