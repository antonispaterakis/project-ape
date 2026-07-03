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
  // Difficulty 1
  { id: 'wm-1-1', module: 'workingMemory', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, sequence: ['7', '3', '9'], sequenceDisplayTime: 2500 },
  { id: 'wm-1-2', module: 'workingMemory', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, sequence: ['2', '8', '5'], sequenceDisplayTime: 2500 },
  { id: 'wm-1-3', module: 'workingMemory', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, sequence: ['1', '6', '4'], sequenceDisplayTime: 2500 },
  // Difficulty 2
  { id: 'wm-2-1', module: 'workingMemory', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, sequence: ['4', '8', '1', '6'], sequenceDisplayTime: 2500 },
  { id: 'wm-2-2', module: 'workingMemory', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, sequence: ['3', '9', '2', '7'], sequenceDisplayTime: 2500 },
  { id: 'wm-2-3', module: 'workingMemory', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, sequence: ['5', '1', '8', '3'], sequenceDisplayTime: 2500 },
  // Difficulty 3
  { id: 'wm-3-1', module: 'workingMemory', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, sequence: ['K', '3', 'R', '7', 'B'], sequenceDisplayTime: 2500 },
  { id: 'wm-3-2', module: 'workingMemory', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, sequence: ['X', '9', 'J', '2', 'M'], sequenceDisplayTime: 2500 },
  { id: 'wm-3-3', module: 'workingMemory', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, sequence: ['T', '4', 'L', '8', 'N'], sequenceDisplayTime: 2500 },
  // Difficulty 4
  { id: 'wm-4-1', module: 'workingMemory', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, sequence: ['5', 'M', '2', 'G', '9', 'D'], sequenceDisplayTime: 2500 },
  { id: 'wm-4-2', module: 'workingMemory', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, sequence: ['7', 'B', '4', 'Y', '1', 'Q'], sequenceDisplayTime: 2500 },
  { id: 'wm-4-3', module: 'workingMemory', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, sequence: ['8', 'F', '3', 'V', '6', 'H'], sequenceDisplayTime: 2500 },
  // Difficulty 5
  { id: 'wm-5-1', module: 'workingMemory', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, sequence: ['W', '4', 'L', '8', 'P', '1', 'F'], sequenceDisplayTime: 2500 },
  { id: 'wm-5-2', module: 'workingMemory', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, sequence: ['R', '9', 'K', '3', 'C', '7', 'M'], sequenceDisplayTime: 2500 },
  { id: 'wm-5-3', module: 'workingMemory', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, sequence: ['D', '2', 'T', '5', 'N', '8', 'J'], sequenceDisplayTime: 2500 },
];

// ═══════════════════════════════════════════════════════════════════
// Processing Speed / Fluid Reasoning  (ps-1 … ps-5)
// ═══════════════════════════════════════════════════════════════════

const processingSpeedQuestions: ProcessingSpeedQuestion[] = [
  // Difficulty 1
  { id: 'ps-1-1', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 2, 4, 6, 8, ?', el: 'Τι ακολουθεί στην ακολουθία: 2, 4, 6, 8, ;' }, options: ['9', '10', '12', '14'], correctIndex: 1, explanation: { en: 'The pattern adds 2 each time: 2→4→6→8→10.', el: 'Το μοτίβο προσθέτει 2 κάθε φορά: 2→4→6→8→10.' } },
  { id: 'ps-1-2', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 5, 10, 15, 20, ?', el: 'Τι ακολουθεί στην ακολουθία: 5, 10, 15, 20, ;' }, options: ['22', '25', '30', '35'], correctIndex: 1, explanation: { en: 'The pattern adds 5 each time.', el: 'Το μοτίβο προσθέτει 5 κάθε φορά.' } },
  { id: 'ps-1-3', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 10, 20, 30, 40, ?', el: 'Τι ακολουθεί στην ακολουθία: 10, 20, 30, 40, ;' }, options: ['45', '50', '55', '60'], correctIndex: 1, explanation: { en: 'The pattern adds 10 each time.', el: 'Το μοτίβο προσθέτει 10 κάθε φορά.' } },
  // Difficulty 2
  { id: 'ps-2-1', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 3, 6, 12, 24, ?', el: 'Τι ακολουθεί στην ακολουθία: 3, 6, 12, 24, ;' }, options: ['30', '36', '48', '96'], correctIndex: 2, explanation: { en: 'Each term is doubled.', el: 'Κάθε όρος διπλασιάζεται.' } },
  { id: 'ps-2-2', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 2, 4, 8, 16, ?', el: 'Τι ακολουθεί στην ακολουθία: 2, 4, 8, 16, ;' }, options: ['24', '32', '48', '64'], correctIndex: 1, explanation: { en: 'Each term is doubled.', el: 'Κάθε όρος διπλασιάζεται.' } },
  { id: 'ps-2-3', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 5, 15, 45, 135, ?', el: 'Τι ακολουθεί στην ακολουθία: 5, 15, 45, 135, ;' }, options: ['205', '305', '405', '505'], correctIndex: 2, explanation: { en: 'Each term is multiplied by 3.', el: 'Κάθε όρος πολλαπλασιάζεται επί 3.' } },
  // Difficulty 3
  { id: 'ps-3-1', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 1, 1, 2, 3, 5, 8, ?', el: 'Τι ακολουθεί στην ακολουθία: 1, 1, 2, 3, 5, 8, ;' }, options: ['10', '11', '13', '15'], correctIndex: 2, explanation: { en: 'Fibonacci sequence.', el: 'Ακολουθία Fibonacci.' } },
  { id: 'ps-3-2', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 2, 3, 5, 8, 12, ?', el: 'Τι ακολουθεί στην ακολουθία: 2, 3, 5, 8, 12, ;' }, options: ['15', '16', '17', '18'], correctIndex: 2, explanation: { en: 'The difference between terms increases by 1 each time (+1, +2, +3, +4, +5).', el: 'Η διαφορά μεταξύ των όρων αυξάνεται κατά 1 κάθε φορά (+1, +2, +3, +4, +5).' } },
  { id: 'ps-3-3', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 1, 4, 9, 16, 25, ?', el: 'Τι ακολουθεί στην ακολουθία: 1, 4, 9, 16, 25, ;' }, options: ['30', '32', '36', '40'], correctIndex: 2, explanation: { en: 'Sequence of perfect squares (1², 2², 3², 4², 5², 6²).', el: 'Ακολουθία τέλειων τετραγώνων (1², 2², 3², 4², 5², 6²).' } },
  // Difficulty 4
  { id: 'ps-4-1', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: { en: 'If A = 1, B = 2, C = 3 ... Z = 26, what is the sum of the letter values in the word "CAB"?', el: 'Αν A = 1, B = 2, C = 3 ... Z = 26 (Αγγλικό αλφάβητο), ποιο είναι το άθροισμα των γραμμάτων στη λέξη "CAB";' }, options: ['5', '6', '7', '8'], correctIndex: 1, explanation: { en: '3 + 1 + 2 = 6.', el: '3 + 1 + 2 = 6.' } },
  { id: 'ps-4-2', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: { en: 'If A = 1, B = 2, C = 3 ... Z = 26, what is the sum of the letter values in the word "BAD"?', el: 'Αν A = 1, B = 2, C = 3 ... Z = 26 (Αγγλικό αλφάβητο), ποιο είναι το άθροισμα των γραμμάτων στη λέξη "BAD";' }, options: ['5', '6', '7', '8'], correctIndex: 2, explanation: { en: '2 + 1 + 4 = 7.', el: '2 + 1 + 4 = 7.' } },
  { id: 'ps-4-3', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: { en: 'What comes next: 1, 8, 27, 64, ?', el: 'Τι ακολουθεί: 1, 8, 27, 64, ;' }, options: ['100', '121', '125', '144'], correctIndex: 2, explanation: { en: 'Sequence of perfect cubes (1³, 2³, 3³, 4³, 5³).', el: 'Ακολουθία τέλειων κύβων (1³, 2³, 3³, 4³, 5³).' } },
  // Difficulty 5
  { id: 'ps-5-1', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 2, 6, 14, 30, 62, ?', el: 'Τι ακολουθεί στην ακολουθία: 2, 6, 14, 30, 62, ;' }, options: ['94', '112', '126', '130'], correctIndex: 2, explanation: { en: 'Pattern n * 2 + 2.', el: 'Μοτίβο n * 2 + 2.' } },
  { id: 'ps-5-2', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 3, 10, 31, 94, ?', el: 'Τι ακολουθεί στην ακολουθία: 3, 10, 31, 94, ;' }, options: ['271', '283', '295', '301'], correctIndex: 1, explanation: { en: 'Pattern n * 3 + 1.', el: 'Μοτίβο n * 3 + 1.' } },
  { id: 'ps-5-3', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: { en: 'What comes next in the sequence: 1, 2, 6, 24, 120, ?', el: 'Τι ακολουθεί στην ακολουθία: 1, 2, 6, 24, 120, ;' }, options: ['520', '620', '720', '840'], correctIndex: 2, explanation: { en: 'Factorial sequence (1!, 2!, 3!, 4!, 5!, 6!).', el: 'Ακολουθία παραγοντικών (1!, 2!, 3!, 4!, 5!, 6!).' } },
];

// ═══════════════════════════════════════════════════════════════════
// Spatial Logic  (sl-1 … sl-5)
//
// Each grid is 3 × 3.  Rows are arrays of 3 strings.
// The final cell (row 2, col 2) is always "?".
// ═══════════════════════════════════════════════════════════════════

const spatialLogicQuestions: SpatialLogicQuestion[] = [
  // Difficulty 1
  { id: 'sl-1-1', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['●', '●', '●'], ['■', '■', '■'], ['▲', '▲', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 2, explanation: { en: 'Each row contains a single repeating shape.', el: 'Κάθε γραμμή περιέχει ένα επαναλαμβανόμενο σχήμα.' } },
  { id: 'sl-1-2', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['◆', '◆', '◆'], ['★', '★', '★'], ['○', '○', '?']], options: ['◆', '★', '○', '●'], correctIndex: 2, explanation: { en: 'Each row contains a single repeating shape.', el: 'Κάθε γραμμή περιέχει ένα επαναλαμβανόμενο σχήμα.' } },
  { id: 'sl-1-3', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['□', '□', '□'], ['△', '△', '△'], ['◇', '◇', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 2, explanation: { en: 'Each row contains a single repeating shape.', el: 'Κάθε γραμμή περιέχει ένα επαναλαμβανόμενο σχήμα.' } },
  // Difficulty 2
  { id: 'sl-2-1', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['●', '■', '▲'], ['■', '▲', '●'], ['▲', '●', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 1, explanation: { en: 'Each row rotates the symbols one position to the left.', el: 'Κάθε γραμμή περιστρέφει τα σύμβολα μία θέση προς τα αριστερά.' } },
  { id: 'sl-2-2', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['★', '○', '◆'], ['○', '◆', '★'], ['◆', '★', '?']], options: ['★', '○', '◆', '●'], correctIndex: 1, explanation: { en: 'Each row rotates the symbols one position to the left.', el: 'Κάθε γραμμή περιστρέφει τα σύμβολα μία θέση προς τα αριστερά.' } },
  { id: 'sl-2-3', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['□', '△', '◇'], ['△', '◇', '□'], ['◇', '□', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 1, explanation: { en: 'Each row rotates the symbols one position to the left.', el: 'Κάθε γραμμή περιστρέφει τα σύμβολα μία θέση προς τα αριστερά.' } },
  // Difficulty 3
  { id: 'sl-3-1', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['●', '■', '▲'], ['▲', '●', '■'], ['■', '▲', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 0, explanation: { en: 'Latin square: each shape once per row and column.', el: 'Λατινικό τετράγωνο: κάθε σχήμα εμφανίζεται μία φορά ανά γραμμή και στήλη.' } },
  { id: 'sl-3-2', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['◆', '★', '○'], ['○', '◆', '★'], ['★', '○', '?']], options: ['◆', '★', '○', '●'], correctIndex: 0, explanation: { en: 'Latin square: each shape once per row and column.', el: 'Λατινικό τετράγωνο: κάθε σχήμα εμφανίζεται μία φορά ανά γραμμή και στήλη.' } },
  { id: 'sl-3-3', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['□', '△', '◇'], ['◇', '□', '△'], ['△', '◇', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 0, explanation: { en: 'Latin square: each shape once per row and column.', el: 'Λατινικό τετράγωνο: κάθε σχήμα εμφανίζεται μία φορά ανά γραμμή και στήλη.' } },
  // Difficulty 4
  { id: 'sl-4-1', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['○', '□', '△'], ['●', '■', '▲'], ['◆', '★', '?']], options: ['●', '◇', '▲', '□'], correctIndex: 1, explanation: { en: 'Column pattern: outline → filled → alternate form.', el: 'Μοτίβο στήλης: περίγραμμα → γεμάτο → εναλλακτική μορφή.' } },
  { id: 'sl-4-2', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['○', '□', '△'], ['○○', '□□', '△△'], ['○○○', '□□□', '?']], options: ['△△', '△△△', '□□□', '○○○'], correctIndex: 1, explanation: { en: 'Column pattern: 1 shape → 2 shapes → 3 shapes.', el: 'Μοτίβο στήλης: 1 σχήμα → 2 σχήματα → 3 σχήματα.' } },
  { id: 'sl-4-3', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['-', '+', '*'], ['--', '++', '**'], ['---', '+++', '?']], options: ['***', '+++', '---', '**'], correctIndex: 0, explanation: { en: 'Column pattern: 1 symbol → 2 symbols → 3 symbols.', el: 'Μοτίβο στήλης: 1 σύμβολο → 2 σύμβολα → 3 σύμβολα.' } },
  // Difficulty 5
  { id: 'sl-5-1', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['●■', '■▲', '●▲'], ['▲◆', '●◆', '●▲'], ['●◆', '▲■', '?']], options: ['●■', '◆■', '▲◆', '●▲'], correctIndex: 1, explanation: { en: 'Union of symbols in each row and column is {●, ■, ▲, ◆}.', el: 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {●, ■, ▲, ◆}.' } },
  { id: 'sl-5-2', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['○□', '□△', '○△'], ['△◇', '○◇', '○△'], ['○◇', '△□', '?']], options: ['○□', '◇□', '△◇', '○△'], correctIndex: 1, explanation: { en: 'Union of symbols in each row and column is {○, □, △, ◇}.', el: 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {○, □, △, ◇}.' } },
  { id: 'sl-5-3', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['★☆', '☆✦', '★✦'], ['✦✧', '★✧', '★✦'], ['★✧', '✦☆', '?']], options: ['★☆', '✧☆', '✦✧', '★✦'], correctIndex: 1, explanation: { en: 'Union of symbols in each row and column is {★, ☆, ✦, ✧}.', el: 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {★, ☆, ✦, ✧}.' } },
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
 * Return a random question matching the module and difficulty,
 * ensuring it hasn't been seen yet.
 */
export function getQuestionByDifficultyAndModule(
  module: ModuleType,
  difficulty: Difficulty,
  seenIds: string[] = []
): Question | undefined {
  const matching = allQuestions.filter(
    (q) => q.module === module && q.difficulty === difficulty && !seenIds.includes(q.id)
  );
  if (matching.length === 0) return undefined;
  // Pick randomly among matching unseen
  const randomIndex = Math.floor(Math.random() * matching.length);
  return matching[randomIndex];
}
