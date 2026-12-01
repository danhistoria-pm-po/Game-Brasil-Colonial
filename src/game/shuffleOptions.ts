export interface ShuffledOptionItem {
  text: string;
  isCorrect: boolean;
  originalIndex: number;
}

export interface ShuffledOptionsResult {
  options: string[];
  items: ShuffledOptionItem[];
  shuffledCorrectIndex: number;
}

/**
 * Pure Fisher-Yates shuffle for multiple-choice alternatives.
 * Associates each option with its correctness status and original index,
 * shuffles a copy without mutating the input array, and returns the new order
 * alongside the updated index of the correct answer.
 */
export function shuffleOptions(
  options: readonly string[],
  correctIndex: number
): ShuffledOptionsResult {
  const items: ShuffledOptionItem[] = options.map((text, index) => ({
    text,
    isCorrect: index === correctIndex,
    originalIndex: index,
  }));

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  const shuffledCorrectIndex = items.findIndex((item) => item.isCorrect);

  return {
    options: items.map((item) => item.text),
    items,
    shuffledCorrectIndex,
  };
}
