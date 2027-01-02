import { suggestNext } from './progression';
import type { ProgramItemTarget, SessionLog } from './progression';

const target: ProgramItemTarget = {
  sets: 3,
  rep_min: 8,
  rep_max: 12,
  weight_step_g: 2500,
};

function session(...sets: [weight_g: number, reps: number][]): SessionLog {
  return { sets: sets.map(([weight_g, reps]) => ({ weight_g, reps })) };
}

describe('rule 1: no history', () => {
  it('suggests no weight and targets rep_min', () => {
    expect(suggestNext(target, [])).toEqual({ weight_g: null, target_reps: 8 });
  });
});

describe('rule 2: all target sets reached rep_max at the top weight', () => {
  it('adds weight_step_g and targets rep_min', () => {
    const history = [session([50000, 12], [50000, 12], [50000, 12])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 52500,
      target_reps: 8,
    });
  });

  it('ignores lighter sets', () => {
    const history = [session([50000, 12], [50000, 12], [50000, 12], [40000, 6])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 52500,
      target_reps: 8,
    });
  });

  it('accepts reps above rep_max', () => {
    const history = [session([50000, 13], [50000, 12], [50000, 12])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 52500,
      target_reps: 8,
    });
  });

  it('does not apply when a top-weight set missed rep_max even with enough sets', () => {
    const history = [session([50000, 12], [50000, 12], [50000, 12], [50000, 6])];
    // falls through to rule 3: weakest top-weight set 6 + 1 = 7
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 7,
    });
  });

  it('does not apply with fewer top-weight sets than the target', () => {
    const history = [session([50000, 12], [50000, 12])];
    // falls through to rule 3: weakest 12 + 1 capped at rep_max
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 12,
    });
  });
});

describe('rule 3: same weight, one more rep than the weakest set', () => {
  it('targets the weakest top-weight set reps plus one', () => {
    const history = [session([50000, 10], [50000, 11], [50000, 8])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 9,
    });
  });

  it('ignores lighter sets when finding the weakest set', () => {
    const history = [session([50000, 10], [50000, 11], [40000, 2])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 11,
    });
  });

  it('caps the target at rep_max', () => {
    const history = [session([50000, 12], [50000, 11], [50000, 12])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 12,
    });
  });

  it('handles a zero-rep set', () => {
    const history = [session([50000, 10], [50000, 0])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 1,
    });
  });
});

describe('rule 4: missed rep_min in the last two sessions at the same weight', () => {
  const missed = [session([50000, 6], [50000, 7]), session([50000, 7], [50000, 7])];

  it('reduces by 10 percent rounded down to weight_step_g and targets rep_min', () => {
    // 50000 * 0.9 = 45000, already a multiple of 2500
    expect(suggestNext(target, missed)).toEqual({
      weight_g: 45000,
      target_reps: 8,
    });
  });

  it('wins over rule 3', () => {
    // rule 3 alone would keep 50000 and target weakest 6 + 1 = 7
    expect(suggestNext(target, missed)).toEqual({
      weight_g: 45000,
      target_reps: 8,
    });
  });

  it('floors the reduction to a weight_step_g multiple', () => {
    const stepTarget = { ...target, weight_step_g: 2000 };
    // 45000 floored to a multiple of 2000 is 44000
    expect(suggestNext(stepTarget, missed)).toEqual({
      weight_g: 44000,
      target_reps: 8,
    });
  });

  it('does not apply when the last two sessions used different weights', () => {
    const history = [session([50000, 6], [50000, 7]), session([47500, 6], [47500, 7])];
    // rule 3: same weight 50000, weakest 6 + 1 = 7
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 7,
    });
  });

  it('does not apply when only the last session missed rep_min', () => {
    const history = [session([50000, 6], [50000, 7]), session([50000, 9], [50000, 10])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 7,
    });
  });

  it('does not apply with a single session of history', () => {
    const history = [session([50000, 6], [50000, 7])];
    expect(suggestNext(target, history)).toEqual({
      weight_g: 50000,
      target_reps: 7,
    });
  });
});
