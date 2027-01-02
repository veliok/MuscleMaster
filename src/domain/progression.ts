export interface SetLog {
  weight_g: number;
  reps: number;
}

/** Sets of one exercise in one finished session. */
export interface SessionLog {
  sets: SetLog[];
}

export interface ProgramItemTarget {
  sets: number;
  rep_min: number;
  rep_max: number;
  weight_step_g: number;
}

export interface Suggestion {
  /** Null when there is no history to suggest a weight from. */
  weight_g: number | null;
  target_reps: number;
}

/**
 * Double progression per docs/architecture.md. `history` holds the finished
 * sessions containing this exercise, most recent first; every session must
 * contain at least one set of the exercise.
 */
export function suggestNext(
  target: ProgramItemTarget,
  history: SessionLog[],
): Suggestion {
  // Rule 1: no history.
  if (history.length === 0) {
    return { weight_g: null, target_reps: target.rep_min };
  }

  const last = history[0];
  const topWeight = topWeightOf(last);
  const topSets = last.sets.filter((s) => s.weight_g === topWeight);
  const weakestTopReps = Math.min(...topSets.map((s) => s.reps));

  // Rule 4: missed rep_min in the last two sessions at the same weight.
  // Wins over rule 3.
  if (
    history.length >= 2 &&
    missedRepMin(last, target) &&
    missedRepMin(history[1], target) &&
    topWeightOf(history[1]) === topWeight
  ) {
    const reduced = Math.floor((topWeight * 0.9) / target.weight_step_g) * target.weight_step_g;
    return { weight_g: reduced, target_reps: target.rep_min };
  }

  // Rule 2: all target sets reached rep_max at the top weight.
  if (topSets.length >= target.sets && topSets.every((s) => s.reps >= target.rep_max)) {
    return { weight_g: topWeight + target.weight_step_g, target_reps: target.rep_min };
  }

  // Rule 3: same weight, one more rep than the weakest set, capped at rep_max.
  return {
    weight_g: topWeight,
    target_reps: Math.min(weakestTopReps + 1, target.rep_max),
  };
}

function topWeightOf(session: SessionLog): number {
  return Math.max(...session.sets.map((s) => s.weight_g));
}

function missedRepMin(session: SessionLog, target: ProgramItemTarget): boolean {
  const topWeight = topWeightOf(session);
  const topSets = session.sets.filter((s) => s.weight_g === topWeight);
  return Math.min(...topSets.map((s) => s.reps)) < target.rep_min;
}
