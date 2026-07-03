# Project APE — Adaptive Psychometric Engine

An adaptive, IQ-style cognitive assessment built with React, TypeScript, and Vite. Question difficulty adjusts in real time based on a **2-Parameter Logistic (2PL) Item Response Theory (IRT)** model fit to the user's running answer history — every response (correctness *and* response time) feeds back into an ability estimate that steers what the next question looks like.

## What it does

The app walks a user through three cognitive modules, five questions each:

- **Working Memory** — a sequence of digits/letters is flashed briefly, then the user must type it back **in reverse order**. Difficulty scales the sequence length (3 items at level 1 up to 7 at level 5).
- **Processing Speed** — rapid multiple-choice pattern-recognition / quick-decision questions, answered against a countdown timer.
- **Spatial Logic** — 3×3 visual matrix-completion puzzles (find the piece that completes the pattern), multiple choice.

After each answer, the app:

1. Records correctness, response time, and points awarded (points decay logarithmically with response time — full credit up to 5s, tapering to zero at the time limit).
2. Re-estimates the user's ability (**θ**, "theta") via Newton-Raphson maximum-likelihood estimation over the full answer history.
3. Picks the difficulty (1–5) for the next question from the updated θ, with streak-based nudges (two in a row correct bumps difficulty up, two in a row wrong bumps it down).

At the end, a results dashboard shows an estimated IQ score with a 68% confidence range plotted on a bell curve, per-module breakdowns (accuracy, scaled score, max memory span), and a response-time chart. Note: Given the rapid 5-minute length of the test, this is presented as a rough cognitive estimate.

## How the adaptive engine works (`src/engine/irtEngine.ts`)

The core is a simplified 2PL IRT model:

```
P(correct | θ, a, b) = 1 / (1 + exp(-a * (θ - b)))
```

- **θ** — the test-taker's latent ability (logit scale, roughly -4 to +4)
- **a** — item discrimination (how sharply an item distinguishes ability levels), fixed per difficulty tier
- **b** — item difficulty parameter, fixed per difficulty tier

Five difficulty tiers (1–5) map to `(a, b)` pairs ranging from `(0.8, -1.5)` (easiest) to `(1.6, 1.8)` (hardest).

Key functions:

- **`calculateTheta`** — Newton-Raphson MLE over the answer history. Iterates `θ ← θ - L'(θ) / L''(θ)` using the 2PL log-likelihood first and second derivatives, clamped to `[-4, 4]`. Edge cases (all-correct / all-incorrect) cap θ at ±3.
- **`selectNextDifficulty`** — maps the current θ to a base difficulty (1–5), then applies ±1 streak adjustments for consecutive correct/incorrect answers.
- **`calculateStandardError`** — `SE(θ) = 1 / √I(θ)`, where information `I(θ) = Σ a_i² P_i Q_i`, used to size the confidence interval.
- **`estimateIQ`** — converts θ to a standard IQ score (`100 + 15θ`) with a narrower 68% CI (`±1.0 × 15 × SE`), clamped to `[40, 160]`.
- **`calculateTimeDecayScore`** — full points for responses ≤5s, then a smooth logarithmic decay to zero at the question's time limit.

## Project structure

```
src/
├── App.tsx                       # Test flow / state machine (welcome → instructions → testing → transition → results)
├── types.ts                      # Shared types: questions, answer records, IRT state, module results
├── engine/
│   ├── irtEngine.ts               # 2PL IRT math (theta estimation, difficulty selection, IQ scoring)
│   └── questionBank.ts            # Static question pool per module and difficulty (1–5)
└── components/
    ├── WelcomeScreen.tsx           # Landing screen with module overview
    ├── InstructionScreen.tsx       # Per-module instructions before each module starts
    ├── TimerBar.tsx                # Countdown bar shown during testing
    ├── WorkingMemoryModule.tsx     # Sequence display + reversed-recall input
    ├── ProcessingSpeedModule.tsx   # Multiple-choice pattern questions
    ├── SpatialLogicModule.tsx      # 3x3 matrix-completion questions
    ├── TransitionScreen.tsx        # Between-module score summary
    └── ResultsDashboard.tsx        # Final IQ estimate, bell curve, per-module stats, response-time chart
```

## Recent Features
- **i18n Localization**: Seamless UI translation between English and Greek via a custom React Context.
- **Skip Functionality**: Allows users to immediately skip a question in any module to save time, automatically assigning a 0 point penalty.
- **Tighter Confidence Intervals**: Confidence ranges adjusted to 68% (1 Standard Error) to provide a more meaningful point estimate spread.
- **Expanded Question Bank**: Extensive pool of non-repeating math, sequence, and logic puzzles ensuring a unique run every time.

## Running locally

Requires Node.js (and npm).

```bash
npm install
npm run dev      # start the Vite dev server
npm run build    # type-check (tsc -b) and build for production
npm run preview  # preview the production build
npm run lint      # run ESLint
```

## Tech stack

- **React 19** + **TypeScript**
- **Vite** for dev/build tooling
- **Tailwind CSS v4** for styling
- **ESLint** (typescript-eslint, react-hooks, react-refresh) for linting

---

## Design Vision / Future Exploration

This repository also contains `Project APE: Adaptive Psychometric Engine.pdf`, an early, **aspirational design exploration** written while planning this project. It sketches a much more ambitious version of the engine — including biometric wearable integration (HealthKit / Bluetooth heart-rate and HRV monitoring), computer-vision-based facial micro-expression analysis (FACS), and voice-agent-driven stress simulation, all feeding into the ability/difficulty model alongside the IRT estimate.

**None of those features are implemented in this codebase.** The current app is a self-contained, browser-based cognitive assessment driven purely by response correctness and timing, as described above. The PDF should be read as a future-direction concept document, not as documentation of existing functionality.
