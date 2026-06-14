import type {
  Difficulty,
  ModuleType,
  Question,
  WorkingMemoryQuestion,
  ProcessingSpeedQuestion,
  SpatialLogicQuestion,
} from '../types';

// ── Helpers ─────────────────────────────────────────────────────────

function timeLimit(difficulty: Difficulty): number {
  switch (difficulty) {
    case 1:
    case 2:
      return 30_000;
    case 3:
      return 35_000;
    case 4:
      return 40_000;
    case 5:
      return 45_000;
  }
}

const MAX_POINTS = 100;

// ═══════════════════════════════════════════════════════════════════
// Working Memory  (wm-1 … wm-5)
// ═══════════════════════════════════════════════════════════════════

const workingMemoryQuestions: WorkingMemoryQuestion[] = [
  {
    id: 'wm-1',
    module: 'workingMemory',
    difficulty: 1,
    timeLimit: timeLimit(1),
    maxPoints: MAX_POINTS,
    sequence: ['7', '3', '9'],
    sequenceDisplayTime: 2500,
  },
  {
    id: 'wm-2',
    module: 'workingMemory',
    difficulty: 2,
    timeLimit: timeLimit(2),
    maxPoints: MAX_POINTS,
    sequence: ['4', '8', '1', '6'],
    sequenceDisplayTime: 2500,
  },
  {
    id: 'wm-3',
    module: 'workingMemory',
    difficulty: 3,
    timeLimit: timeLimit(3),
    maxPoints: MAX_POINTS,
    sequence: ['K', '3', 'R', '7', 'B'],
    sequenceDisplayTime: 2500,
  },
  {
    id: 'wm-4',
    module: 'workingMemory',
    difficulty: 4,
    timeLimit: timeLimit(4),
    maxPoints: MAX_POINTS,
    sequence: ['5', 'M', '2', 'G', '9', 'D'],
    sequenceDisplayTime: 2500,
  },
  {
    id: 'wm-5',
    module: 'workingMemory',
    difficulty: 5,
    timeLimit: timeLimit(5),
    maxPoints: MAX_POINTS,
    sequence: ['W', '4', 'L', '8', 'P', '1', 'F'],
    sequenceDisplayTime: 2500,
  },
];

// ═══════════════════════════════════════════════════════════════════
// Processing Speed / Fluid Reasoning  (ps-1 … ps-5)
// ═══════════════════════════════════════════════════════════════════

const processingSpeedQuestions: ProcessingSpeedQuestion[] = [
  {
    id: 'ps-1',
    module: 'processingSpeed',
    difficulty: 1,
    timeLimit: timeLimit(1),
    maxPoints: MAX_POINTS,
    prompt: 'What comes next in the sequence: 2, 4, 6, 8, ?',
    options: ['9', '10', '12', '14'],
    correctIndex: 1,
    explanation: 'The pattern adds 2 each time: 2→4→6→8→10.',
  },
  {
    id: 'ps-2',
    module: 'processingSpeed',
    difficulty: 2,
    timeLimit: timeLimit(2),
    maxPoints: MAX_POINTS,
    prompt: 'What comes next in the sequence: 3, 6, 12, 24, ?',
    options: ['30', '36', '48', '96'],
    correctIndex: 2,
    explanation: 'Each term is doubled: 3→6→12→24→48.',
  },
  {
    id: 'ps-3',
    module: 'processingSpeed',
    difficulty: 3,
    timeLimit: timeLimit(3),
    maxPoints: MAX_POINTS,
    prompt: 'What comes next in the sequence: 1, 1, 2, 3, 5, 8, ?',
    options: ['10', '11', '13', '15'],
    correctIndex: 2,
    explanation:
      'This is the Fibonacci sequence — each term is the sum of the two preceding terms: 5 + 8 = 13.',
  },
  {
    id: 'ps-4',
    module: 'processingSpeed',
    difficulty: 4,
    timeLimit: timeLimit(4),
    maxPoints: MAX_POINTS,
    prompt:
      'If A = 1, B = 2, C = 3 … Z = 26, what is the sum of the letter values in the word "CAB"?',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation: 'C = 3, A = 1, B = 2.  Sum = 3 + 1 + 2 = 6.',
  },
  {
    id: 'ps-5',
    module: 'processingSpeed',
    difficulty: 5,
    timeLimit: timeLimit(5),
    maxPoints: MAX_POINTS,
    prompt: 'What comes next in the sequence: 2, 6, 14, 30, 62, ?',
    options: ['94', '112', '126', '130'],
    correctIndex: 2,
    explanation:
      'Each term follows the pattern n × 2 + 2: 2→6→14→30→62→126.',
  },
];

// ═══════════════════════════════════════════════════════════════════
// Spatial Logic  (sl-1 … sl-5)
//
// Each grid is 3 × 3.  Rows are arrays of 3 strings.
// The final cell (row 2, col 2) is always "?".
// ═══════════════════════════════════════════════════════════════════

const spatialLogicQuestions: SpatialLogicQuestion[] = [
  // ── Difficulty 1: Simple row repetition ────────────────────────
  //
  //  ● ● ●
  //  ■ ■ ■
  //  ▲ ▲ ?      → ▲  (each row repeats the same shape)
  {
    id: 'sl-1',
    module: 'spatialLogic',
    difficulty: 1,
    timeLimit: timeLimit(1),
    maxPoints: MAX_POINTS,
    gridItems: [
      ['●', '●', '●'],
      ['■', '■', '■'],
      ['▲', '▲', '?'],
    ],
    options: ['●', '■', '▲', '◆'],
    correctIndex: 2,
    explanation:
      'Each row contains a single repeating shape. Row 3 uses ▲, so the missing cell is ▲.',
  },

  // ── Difficulty 2: Row rotation pattern ─────────────────────────
  //
  //  ● ■ ▲
  //  ■ ▲ ●
  //  ▲ ● ?      → ■  (each row is a left-rotation of the previous)
  {
    id: 'sl-2',
    module: 'spatialLogic',
    difficulty: 2,
    timeLimit: timeLimit(2),
    maxPoints: MAX_POINTS,
    gridItems: [
      ['●', '■', '▲'],
      ['■', '▲', '●'],
      ['▲', '●', '?'],
    ],
    options: ['●', '■', '▲', '◆'],
    correctIndex: 1,
    explanation:
      'Each row rotates the symbols one position to the left. Continuing the pattern, row 3 ends with ■.',
  },

  // ── Difficulty 3: Latin square — each shape once per row & col ─
  //
  //  ● ■ ▲
  //  ▲ ● ■
  //  ■ ▲ ?      → ●  (Latin-square constraint)
  {
    id: 'sl-3',
    module: 'spatialLogic',
    difficulty: 3,
    timeLimit: timeLimit(3),
    maxPoints: MAX_POINTS,
    gridItems: [
      ['●', '■', '▲'],
      ['▲', '●', '■'],
      ['■', '▲', '?'],
    ],
    options: ['●', '■', '▲', '◆'],
    correctIndex: 0,
    explanation:
      'Each row and each column contains all three shapes exactly once. The missing cell must be ●.',
  },

  // ── Difficulty 4: Additive overlay pattern ─────────────────────
  //
  //  ○  □  △
  //  ●  ■  ▲
  //  ◆  ★  ?      → ◇
  //
  // Pattern: row 1 = hollow shapes, row 2 = filled shapes,
  //          row 3 = diamond-family transformations of each column.
  //
  // Column 1: ○ → ● → ◆   (circle → filled → diamond)
  // Column 2: □ → ■ → ★   (square → filled → star)
  // Column 3: △ → ▲ → ?   → ◇ (triangle → filled → outlined diamond)
  {
    id: 'sl-4',
    module: 'spatialLogic',
    difficulty: 4,
    timeLimit: timeLimit(4),
    maxPoints: MAX_POINTS,
    gridItems: [
      ['○', '□', '△'],
      ['●', '■', '▲'],
      ['◆', '★', '?'],
    ],
    options: ['●', '◇', '▲', '□'],
    correctIndex: 1,
    explanation:
      'Each column follows a three-stage transformation: outline → filled → alternate form. Column 3: △ → ▲ → ◇.',
  },

  // ── Difficulty 5: XOR-style combination with rotation ──────────
  //
  //  ●■  ■▲  ●▲
  //  ▲◆  ●◆  ●▲
  //  ●◆  ▲■  ?       → ◆■
  //
  // Rule: each cell contains two symbols.
  // XOR-like combination of row & column "generators":
  //   Row generators : {●,■}  {▲,◆}  {●,◆}
  //   Col generators : {●,■}  {■,▲}  {●,▲}
  //   Cell = symmetric difference of row-gen ∪ col-gen,
  //          keeping 2 unique symbols.
  //
  //   (row 3, col 3) → row-gen {●,◆} ⊕ col-gen {●,▲}
  //     shared: ●  → remove  → remaining: ◆, ▲  BUT we need
  //     to verify against the grid …
  //
  //   Simpler rule for the solver to discover:
  //   In every row the union of all symbols = {●,■,▲,◆}.
  //   Row 3 so far has: ●,◆,▲,■ → missing pair = ◆■.
  //   Verify column 3: col has ●▲, ●▲ → missing pair = ◆■  ✓
  {
    id: 'sl-5',
    module: 'spatialLogic',
    difficulty: 5,
    timeLimit: timeLimit(5),
    maxPoints: MAX_POINTS,
    gridItems: [
      ['●■', '■▲', '●▲'],
      ['▲◆', '●◆', '●▲'],
      ['●◆', '▲■', '?'],
    ],
    options: ['●■', '◆■', '▲◆', '●▲'],
    correctIndex: 1,
    explanation:
      'In every row and column the union of all symbols equals {●, ■, ▲, ◆}. Row 3 already has ●, ◆, ▲, ■ via its first two cells; column 3 has ●▲ twice — it needs ◆■ to complete the set.',
  },
];

// ═══════════════════════════════════════════════════════════════════
// Public API
// ═══════════════════════════════════════════════════════════════════

const allQuestions: Question[] = [
  ...workingMemoryQuestions,
  ...processingSpeedQuestions,
  ...spatialLogicQuestions,
];

/**
 * Return every question for a given module.
 */
export function getQuestionsByModule(module: ModuleType): Question[] {
  return allQuestions.filter((q) => q.module === module);
}

/**
 * Return the first question matching both module and difficulty,
 * or `undefined` if none exists.
 */
export function getQuestionByDifficultyAndModule(
  module: ModuleType,
  difficulty: Difficulty,
): Question | undefined {
  return allQuestions.find(
    (q) => q.module === module && q.difficulty === difficulty,
  );
}
