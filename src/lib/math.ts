export const RPE_CHART: Record<number, Record<number, number>> = {
  10: { 1: 100, 2: 95.5, 3: 92.2, 4: 89.2, 5: 86.3, 6: 83.7, 7: 81.1, 8: 78.6, 9: 76.2, 10: 73.9, 11: 71.7, 12: 69.4 },
  9.5: { 1: 97.8, 2: 93.9, 3: 90.7, 4: 87.8, 5: 85.0, 6: 82.4, 7: 79.9, 8: 77.4, 9: 75.1, 10: 72.3, 11: 70.3, 12: 68.0 },
  9: { 1: 95.5, 2: 92.2, 3: 89.2, 4: 86.3, 5: 83.7, 6: 81.1, 7: 78.6, 8: 76.2, 9: 73.9, 10: 70.7, 11: 68.9, 12: 66.7 },
  8.5: { 1: 93.9, 2: 90.7, 3: 87.8, 4: 85.0, 5: 82.4, 6: 79.9, 7: 77.4, 8: 75.1, 9: 72.3, 10: 69.4, 11: 67.5, 12: 65.3 },
  8: { 1: 92.2, 2: 89.2, 3: 86.3, 4: 83.7, 5: 81.1, 6: 78.6, 7: 76.2, 8: 73.9, 9: 70.7, 10: 68.0, 11: 66.1, 12: 64.0 },
  7.5: { 1: 90.7, 2: 87.8, 3: 85.0, 4: 82.4, 5: 79.9, 6: 77.4, 7: 75.1, 8: 72.3, 9: 69.4, 10: 66.7, 11: 64.8, 12: 62.6 },
  7: { 1: 89.2, 2: 86.3, 3: 83.7, 4: 81.1, 5: 78.6, 6: 76.2, 7: 73.9, 8: 70.7, 9: 68.0, 10: 65.3, 11: 63.4, 12: 61.3 },
  6.5: { 1: 87.8, 2: 85.0, 3: 82.4, 4: 79.9, 5: 77.4, 6: 75.1, 7: 72.3, 8: 69.4, 9: 66.7, 10: 64.0, 11: 62.1, 12: 60.0 },
  6: { 1: 86.3, 2: 83.7, 3: 81.1, 4: 78.6, 5: 76.2, 6: 73.9, 7: 70.7, 8: 68.0, 9: 65.3, 10: 62.6, 11: 60.8, 12: 58.6 },
};

export function snapWeight(weight: number, increment: number = 2.5): number {
  if (increment <= 0) return weight;
  return Math.round(weight / increment) * increment;
}

export function getMultiplier(reps: number, rpe: number): number {
  if (RPE_CHART[rpe] && RPE_CHART[rpe][reps]) {
    return RPE_CHART[rpe][reps] / 100;
  }
  
  // Fallback: Epley formula
  const rir = 10 - rpe;
  const effectiveReps = reps + rir;
  if (effectiveReps <= 1) return 1.0;
  return 1 / (1 + 0.0333 * effectiveReps);
}

export function calculate1RM(weight: number, reps: number, rpe: number): number {
  if (!weight || !reps || !rpe) return 0;
  const mult = getMultiplier(reps, rpe);
  return weight / mult;
}

export function calculateTargetWeight(oneRM: number, reps: number, rpe: number): number {
  if (!oneRM || !reps || !rpe) return 0;
  return oneRM * getMultiplier(reps, rpe);
}
