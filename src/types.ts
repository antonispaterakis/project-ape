// ─── Core Enums & Literals ────────────────────────────────────────────────────

export type ModuleType = 'workingMemory' | 'processingSpeed' | 'spatialLogic';
export type Phase = 'welcome' | 'instructions' | 'testing' | 'transition' | 'results';
export type Difficulty = 1 | 2 | 3 | 4 | 5;

// ─── Question Types ───────────────────────────────────────────────────────────

interface QuestionBase {
  id: string;
  module: ModuleType;
  difficulty: Difficulty;
  timeLimit: number;   // milliseconds
  maxPoints: number;
}

export interface WorkingMemoryQuestion extends QuestionBase {
  module: 'workingMemory';
  sequence: string[];
  sequenceDisplayTime: number; // milliseconds
}

export interface ProcessingSpeedQuestion extends QuestionBase {
  module: 'processingSpeed';
  prompt: { en: string; el: string };
  options: string[];
  correctIndex: number;
  explanation: { en: string; el: string };
}

export interface SpatialLogicQuestion extends QuestionBase {
  module: 'spatialLogic';
  gridItems: string[][];  // 3x3 grid, last cell is "?"
  options: string[];
  correctIndex: number;
  explanation: { en: string; el: string };
}

export type Question = WorkingMemoryQuestion | ProcessingSpeedQuestion | SpatialLogicQuestion;

// ─── Answer & State Types ─────────────────────────────────────────────────────

export interface AnswerRecord {
  questionId: string;
  module: ModuleType;
  difficulty: Difficulty;
  isCorrect: boolean;
  responseTimeMs: number;
  pointsAwarded: number;
  maxPoints: number;
  rawInput: string;
}

export interface IRTState {
  currentTheta: number;       // ability estimate (logit scale)
  standardError: number;
  questionHistory: AnswerRecord[];
  consecutiveCorrect: number;
  consecutiveIncorrect: number;
}

export interface ModuleResult {
  moduleName: ModuleType;
  questionsAnswered: number;
  correctCount: number;
  averageResponseTimeMs: number;
  maxSpan: number;            // for working memory
  rawScore: number;
  scaledScore: number;        // 0-100
}

export interface TestState {
  phase: Phase;
  currentModule: ModuleType;
  currentQuestionIndex: number;
  currentQuestion: Question | null;
  irtState: IRTState;
  moduleResults: ModuleResult[];
  estimatedIQ: number | null;
  iqRange: [number, number] | null;
  startTime: number;
  questionStartTime: number | null;
}
