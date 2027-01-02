import { estimate1RM } from './oneRM';

describe('estimate1RM', () => {
  it('returns null outside 1 to 12 reps', () => {
    expect(estimate1RM(60000, 0)).toBeNull();
    expect(estimate1RM(60000, 13)).toBeNull();
    expect(estimate1RM(60000, 30)).toBeNull();
  });

  it('returns the weight itself for a single rep', () => {
    expect(estimate1RM(60000, 1)).toBe(60000);
  });

  it('applies the Epley formula for 2 to 12 reps', () => {
    // weight * (1 + reps / 30), per docs/architecture.md
    expect(estimate1RM(60000, 5)).toBeCloseTo(70000, 5);
    expect(estimate1RM(60000, 2)).toBeCloseTo(64000, 5);
    expect(estimate1RM(60000, 12)).toBeCloseTo(84000, 5);
  });

  it('returns the unrounded Epley value for non-integer results', () => {
    // 50000 * (1 + 5/30) = 350000 / 6
    expect(estimate1RM(50000, 5)).toBeCloseTo(350000 / 6, 5);
  });

  it('treats 12 reps as the upper boundary', () => {
    expect(estimate1RM(100000, 12)).toBeCloseTo(140000, 5);
    expect(estimate1RM(100000, 13)).toBeNull();
  });
});
