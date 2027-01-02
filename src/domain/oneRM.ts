/**
 * Estimated one-rep max (Epley), per docs/architecture.md:
 * weight * (1 + reps / 30), only for sets with 1 to 12 reps.
 * A single rep returns the weight itself. Weights are grams.
 */
export function estimate1RM(weight_g: number, reps: number): number | null {
  if (reps < 1 || reps > 12) {
    return null;
  }
  if (reps === 1) {
    return weight_g;
  }
  return weight_g * (1 + reps / 30);
}
