import type { AnswerRecord, Difficulty } from '../types';

// ── IRT Parameters ──────────────────────────────────────────────────
//
// We use a simplified 2-Parameter Logistic (2PL) IRT model.
//
//   P(correct | θ, a, b) = 1 / (1 + exp(-a * (θ - b)))
//
// where:
//   θ  = latent ability
//   a  = discrimination (held constant per difficulty tier)
//   b  = item difficulty parameter
//
// Discrimination and difficulty mappings for the 5 tiers:

const DIFFICULTY_PARAMS: Record<Difficulty, { a: number; b: number }> = {
  1: { a: 0.8, b: -1.5 },
  2: { a: 1.0, b: -0.5 },
  3: { a: 1.2, b: 0.0 },
  4: { a: 1.4, b: 0.8 },
  5: { a: 1.6, b: 1.8 },
};

// ── Helpers ─────────────────────────────────────────────────────────

/** Logistic (sigmoid) function */
function logistic(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

/** Probability of a correct response under 2PL */
function probCorrect(theta: number, a: number, b: number): number {
  return logistic(a * (theta - b));
}

/** Clamp a number to [min, max] */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

// ── 1. calculateTheta ───────────────────────────────────────────────
//
// Maximum Likelihood Estimation (MLE) via Newton-Raphson iteration.
//
// Log-likelihood:
//   L(θ) = Σ [ u_i * ln P_i + (1 - u_i) * ln(1 - P_i) ]
//
// First derivative:
//   L'(θ) = Σ [ a_i * (u_i - P_i) ]
//
// Second derivative (information):
//   L''(θ) = -Σ [ a_i² * P_i * (1 - P_i) ]
//
// Update: θ_new = θ_old - L'(θ) / L''(θ)

export function calculateTheta(history: AnswerRecord[]): number {
  if (history.length === 0) return 0;

  // Edge case: all correct → cap at +3; all incorrect → cap at -3
  const allCorrect = history.every((r) => r.isCorrect);
  const allIncorrect = history.every((r) => !r.isCorrect);
  if (allCorrect) return 3.0;
  if (allIncorrect) return -3.0;

  let theta = 0; // initial estimate
  const MAX_ITER = 30;
  const CONVERGENCE = 1e-6;

  for (let iter = 0; iter < MAX_ITER; iter++) {
    let firstDeriv = 0;
    let secondDeriv = 0;

    for (const record of history) {
      const { a, b } = DIFFICULTY_PARAMS[record.difficulty];
      const p = probCorrect(theta, a, b);
      const u = record.isCorrect ? 1 : 0;

      firstDeriv += a * (u - p);
      secondDeriv -= a * a * p * (1 - p);
    }

    // Guard against near-zero second derivative
    if (Math.abs(secondDeriv) < 1e-10) break;

    const delta = firstDeriv / secondDeriv;
    theta -= delta;

    // Bound theta to a reasonable range [-4, 4]
    theta = clamp(theta, -4, 4);

    if (Math.abs(delta) < CONVERGENCE) break;
  }

  return theta;
}

// ── 2. selectNextDifficulty ─────────────────────────────────────────
//
// Maps continuous theta to a discrete difficulty level 1-5, then
// applies streak-based adjustments.

export function selectNextDifficulty(
  theta: number,
  consecutiveCorrect: number,
  consecutiveIncorrect: number,
): Difficulty {
  // Base mapping: theta → difficulty
  let level: number;
  if (theta <= -1.2) level = 1;
  else if (theta <= -0.3) level = 2;
  else if (theta <= 0.5) level = 3;
  else if (theta <= 1.3) level = 4;
  else level = 5;

  // Streak adjustments
  if (consecutiveCorrect >= 2) level += 1;
  if (consecutiveIncorrect >= 2) level -= 1;

  return clamp(level, 1, 5) as Difficulty;
}

// ── 3. calculateStandardError ───────────────────────────────────────
//
// SE(θ) = 1 / √I(θ)   where  I(θ) = Σ a_i² P_i Q_i

export function calculateStandardError(history: AnswerRecord[]): number {
  if (history.length === 0) return 5.0; // very uncertain prior

  const theta = calculateTheta(history);
  let information = 0;

  for (const record of history) {
    const { a, b } = DIFFICULTY_PARAMS[record.difficulty];
    const p = probCorrect(theta, a, b);
    const q = 1 - p;
    information += a * a * p * q;
  }

  if (information < 1e-10) return 5.0;
  return 1 / Math.sqrt(information);
}

// ── 4. estimateIQ ───────────────────────────────────────────────────
//
// IQ = 100 + 15 * θ   (standard score conversion)
// 95 % confidence interval ≈ IQ ± 1.96 * 15 * SE

export function estimateIQ(
  theta: number,
  se?: number,
): { estimate: number; range: [number, number] } {
  const estimate = Math.round(100 + 15 * theta);

  const effectiveSE = se ?? 0.5;           // default SE if not supplied
  // Use 1.0 (approx 68% confidence) instead of 1.96 for a narrower reported range
  const marginIQ = Math.round(1.0 * 15 * effectiveSE);

  const lo = Math.max(40, estimate - marginIQ);
  const hi = Math.min(160, estimate + marginIQ);

  return { estimate: clamp(estimate, 40, 160), range: [lo, hi] };
}

// ── 5. calculateTimeDecayScore ──────────────────────────────────────
//
// Full points for response ≤ 5 000 ms.
// Logarithmic decay from 5 000 ms to timeLimit.
// Zero at or beyond timeLimit.
//
//   score = maxPoints * max(0, 1 - ln(t / 5000) / ln(timeLimit / 5000))
//
// This gives a smooth, perceptually fair curve: the first few extra
// seconds cost relatively little, but dawdling is increasingly penalised.

export function calculateTimeDecayScore(
  responseTimeMs: number,
  timeLimitMs: number,
  maxPoints: number,
): number {
  if (responseTimeMs <= 0) return maxPoints;
  if (responseTimeMs >= timeLimitMs) return 0;

  const FULL_CREDIT_MS = 5000;

  if (responseTimeMs <= FULL_CREDIT_MS) return maxPoints;

  // Guard: timeLimit must be > FULL_CREDIT_MS for the log ratio to work
  if (timeLimitMs <= FULL_CREDIT_MS) {
    // Linear fallback when timeLimit is extremely short
    const fraction = 1 - (responseTimeMs - FULL_CREDIT_MS) / (timeLimitMs - FULL_CREDIT_MS);
    return Math.max(0, Math.round(maxPoints * fraction));
  }

  const ratio = Math.log(responseTimeMs / FULL_CREDIT_MS) / Math.log(timeLimitMs / FULL_CREDIT_MS);
  const score = maxPoints * Math.max(0, 1 - ratio);

  return Math.round(score);
}
