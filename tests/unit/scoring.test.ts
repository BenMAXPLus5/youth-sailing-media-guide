import { describe, it, expect } from 'vitest';
import { totalScore, averageScore, performanceLevel, isValidScore } from '../../src/lib/scoring';

describe('scoring', () => {
  const scores = { keyMessages: 3, brevity: 4, bridging: 2, accuracy: 3, respect: 4, safetyPrivacy: 3 };

  it('calculates total score', () => {
    expect(totalScore(scores)).toBe(19);
  });

  it('calculates average score', () => {
    const avg = averageScore(scores);
    expect(avg).toBeCloseTo(3.167, 2);
  });

  it('determines performance level', () => {
    expect(performanceLevel(3.5)).toBe('strong');
    expect(performanceLevel(2.5)).toBe('good');
    expect(performanceLevel(1.5)).toBe('developing');
    expect(performanceLevel(1.0)).toBe('needs-work');
  });

  it('validates scores', () => {
    expect(isValidScore(1)).toBe(true);
    expect(isValidScore(4)).toBe(true);
    expect(isValidScore(0)).toBe(false);
    expect(isValidScore(5)).toBe(false);
    expect(isValidScore('3')).toBe(false);
    expect(isValidScore(null)).toBe(false);
  });
});
