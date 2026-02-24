/** Rubric scoring utilities */

export interface RubricScores {
  keyMessages: number;
  brevity: number;
  bridging: number;
  accuracy: number;
  respect: number;
  safetyPrivacy: number;
}

export function totalScore(scores: RubricScores): number {
  return (
    scores.keyMessages +
    scores.brevity +
    scores.bridging +
    scores.accuracy +
    scores.respect +
    scores.safetyPrivacy
  );
}

export function averageScore(scores: RubricScores): number {
  return totalScore(scores) / 6;
}

export type PerformanceLevel = 'needs-work' | 'developing' | 'good' | 'strong';

export function performanceLevel(avg: number): PerformanceLevel {
  if (avg >= 3.5) return 'strong';
  if (avg >= 2.5) return 'good';
  if (avg >= 1.5) return 'developing';
  return 'needs-work';
}

export function performanceLabel(level: PerformanceLevel): string {
  switch (level) {
    case 'strong': return 'Strong';
    case 'good': return 'Good';
    case 'developing': return 'Developing';
    case 'needs-work': return 'Needs work';
  }
}

export function isValidScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 4;
}
