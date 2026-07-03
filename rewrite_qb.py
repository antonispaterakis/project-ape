import re

with open('src/engine/questionBank.ts', 'r') as f:
    content = f.read()

# Add more working memory questions
wm_new = """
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
"""
content = re.sub(r'const workingMemoryQuestions: WorkingMemoryQuestion\[\] = \[.*?\];', wm_new.strip(), content, flags=re.DOTALL)

ps_new = """
const processingSpeedQuestions: ProcessingSpeedQuestion[] = [
  // Difficulty 1
  { id: 'ps-1-1', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 2, 4, 6, 8, ?', options: ['9', '10', '12', '14'], correctIndex: 1, explanation: 'The pattern adds 2 each time: 2→4→6→8→10.' },
  { id: 'ps-1-2', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 5, 10, 15, 20, ?', options: ['22', '25', '30', '35'], correctIndex: 1, explanation: 'The pattern adds 5 each time.' },
  { id: 'ps-1-3', module: 'processingSpeed', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 10, 20, 30, 40, ?', options: ['45', '50', '55', '60'], correctIndex: 1, explanation: 'The pattern adds 10 each time.' },
  // Difficulty 2
  { id: 'ps-2-1', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 3, 6, 12, 24, ?', options: ['30', '36', '48', '96'], correctIndex: 2, explanation: 'Each term is doubled.' },
  { id: 'ps-2-2', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 2, 4, 8, 16, ?', options: ['24', '32', '48', '64'], correctIndex: 1, explanation: 'Each term is doubled.' },
  { id: 'ps-2-3', module: 'processingSpeed', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 5, 15, 45, 135, ?', options: ['205', '305', '405', '505'], correctIndex: 2, explanation: 'Each term is multiplied by 3.' },
  // Difficulty 3
  { id: 'ps-3-1', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 1, 1, 2, 3, 5, 8, ?', options: ['10', '11', '13', '15'], correctIndex: 2, explanation: 'Fibonacci sequence.' },
  { id: 'ps-3-2', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 2, 3, 5, 8, 12, ?', options: ['15', '16', '17', '18'], correctIndex: 2, explanation: 'The difference between terms increases by 1 each time (+1, +2, +3, +4, +5).' },
  { id: 'ps-3-3', module: 'processingSpeed', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 1, 4, 9, 16, 25, ?', options: ['30', '32', '36', '40'], correctIndex: 2, explanation: 'Sequence of perfect squares (1², 2², 3², 4², 5², 6²).' },
  // Difficulty 4
  { id: 'ps-4-1', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: 'If A = 1, B = 2, C = 3 ... Z = 26, what is the sum of the letter values in the word "CAB"?', options: ['5', '6', '7', '8'], correctIndex: 1, explanation: '3 + 1 + 2 = 6.' },
  { id: 'ps-4-2', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: 'If A = 1, B = 2, C = 3 ... Z = 26, what is the sum of the letter values in the word "BAD"?', options: ['5', '6', '7', '8'], correctIndex: 2, explanation: '2 + 1 + 4 = 7.' },
  { id: 'ps-4-3', module: 'processingSpeed', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, prompt: 'What comes next: 1, 8, 27, 64, ?', options: ['100', '121', '125', '144'], correctIndex: 2, explanation: 'Sequence of perfect cubes (1³, 2³, 3³, 4³, 5³).' },
  // Difficulty 5
  { id: 'ps-5-1', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 2, 6, 14, 30, 62, ?', options: ['94', '112', '126', '130'], correctIndex: 2, explanation: 'Pattern n * 2 + 2.' },
  { id: 'ps-5-2', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 3, 10, 31, 94, ?', options: ['271', '283', '295', '301'], correctIndex: 1, explanation: 'Pattern n * 3 + 1.' },
  { id: 'ps-5-3', module: 'processingSpeed', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, prompt: 'What comes next in the sequence: 1, 2, 6, 24, 120, ?', options: ['520', '620', '720', '840'], correctIndex: 2, explanation: 'Factorial sequence (1!, 2!, 3!, 4!, 5!, 6!).' },
];
"""
content = re.sub(r'const processingSpeedQuestions: ProcessingSpeedQuestion\[\] = \[.*?\];', ps_new.strip(), content, flags=re.DOTALL)

sl_new = """
const spatialLogicQuestions: SpatialLogicQuestion[] = [
  // Difficulty 1
  { id: 'sl-1-1', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['●', '●', '●'], ['■', '■', '■'], ['▲', '▲', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 2, explanation: 'Each row contains a single repeating shape.' },
  { id: 'sl-1-2', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['◆', '◆', '◆'], ['★', '★', '★'], ['○', '○', '?']], options: ['◆', '★', '○', '●'], correctIndex: 2, explanation: 'Each row contains a single repeating shape.' },
  { id: 'sl-1-3', module: 'spatialLogic', difficulty: 1, timeLimit: timeLimit(1), maxPoints: MAX_POINTS, gridItems: [['□', '□', '□'], ['△', '△', '△'], ['◇', '◇', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 2, explanation: 'Each row contains a single repeating shape.' },
  // Difficulty 2
  { id: 'sl-2-1', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['●', '■', '▲'], ['■', '▲', '●'], ['▲', '●', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 1, explanation: 'Each row rotates the symbols one position to the left.' },
  { id: 'sl-2-2', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['★', '○', '◆'], ['○', '◆', '★'], ['◆', '★', '?']], options: ['★', '○', '◆', '●'], correctIndex: 1, explanation: 'Each row rotates the symbols one position to the left.' },
  { id: 'sl-2-3', module: 'spatialLogic', difficulty: 2, timeLimit: timeLimit(2), maxPoints: MAX_POINTS, gridItems: [['□', '△', '◇'], ['△', '◇', '□'], ['◇', '□', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 1, explanation: 'Each row rotates the symbols one position to the left.' },
  // Difficulty 3
  { id: 'sl-3-1', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['●', '■', '▲'], ['▲', '●', '■'], ['■', '▲', '?']], options: ['●', '■', '▲', '◆'], correctIndex: 0, explanation: 'Latin square: each shape once per row and column.' },
  { id: 'sl-3-2', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['◆', '★', '○'], ['○', '◆', '★'], ['★', '○', '?']], options: ['◆', '★', '○', '●'], correctIndex: 0, explanation: 'Latin square: each shape once per row and column.' },
  { id: 'sl-3-3', module: 'spatialLogic', difficulty: 3, timeLimit: timeLimit(3), maxPoints: MAX_POINTS, gridItems: [['□', '△', '◇'], ['◇', '□', '△'], ['△', '◇', '?']], options: ['□', '△', '◇', '◆'], correctIndex: 0, explanation: 'Latin square: each shape once per row and column.' },
  // Difficulty 4
  { id: 'sl-4-1', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['○', '□', '△'], ['●', '■', '▲'], ['◆', '★', '?']], options: ['●', '◇', '▲', '□'], correctIndex: 1, explanation: 'Column pattern: outline → filled → alternate form.' },
  { id: 'sl-4-2', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['○', '□', '△'], ['○○', '□□', '△△'], ['○○○', '□□□', '?']], options: ['△△', '△△△', '□□□', '○○○'], correctIndex: 1, explanation: 'Column pattern: 1 shape → 2 shapes → 3 shapes.' },
  { id: 'sl-4-3', module: 'spatialLogic', difficulty: 4, timeLimit: timeLimit(4), maxPoints: MAX_POINTS, gridItems: [['-', '+', '*'], ['--', '++', '**'], ['---', '+++', '?']], options: ['***', '+++', '---', '**'], correctIndex: 0, explanation: 'Column pattern: 1 symbol → 2 symbols → 3 symbols.' },
  // Difficulty 5
  { id: 'sl-5-1', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['●■', '■▲', '●▲'], ['▲◆', '●◆', '●▲'], ['●◆', '▲■', '?']], options: ['●■', '◆■', '▲◆', '●▲'], correctIndex: 1, explanation: 'Union of symbols in each row and column is {●, ■, ▲, ◆}.' },
  { id: 'sl-5-2', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['○□', '□△', '○△'], ['△◇', '○◇', '○△'], ['○◇', '△□', '?']], options: ['○□', '◇□', '△◇', '○△'], correctIndex: 1, explanation: 'Union of symbols in each row and column is {○, □, △, ◇}.' },
  { id: 'sl-5-3', module: 'spatialLogic', difficulty: 5, timeLimit: timeLimit(5), maxPoints: MAX_POINTS, gridItems: [['★☆', '☆✦', '★✦'], ['✦✧', '★✧', '★✦'], ['★✧', '✦☆', '?']], options: ['★☆', '✧☆', '✦✧', '★✦'], correctIndex: 1, explanation: 'Union of symbols in each row and column is {★, ☆, ✦, ✧}.' },
];
"""
content = re.sub(r'const spatialLogicQuestions: SpatialLogicQuestion\[\] = \[.*?\];', sl_new.strip(), content, flags=re.DOTALL)

# Modify the getters
getter_new = """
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
"""
content = re.sub(r'/\*\*\n \* Return every question for a given module.*', getter_new.strip() + '\n', content, flags=re.DOTALL)

with open('src/engine/questionBank.ts', 'w') as f:
    f.write(content)

