import { useState, useCallback, useRef, useEffect } from 'react';
import type {
  Phase,
  ModuleType,
  Question,
  AnswerRecord,
  IRTState,
  ModuleResult,
  Difficulty,
  WorkingMemoryQuestion,
  ProcessingSpeedQuestion,
  SpatialLogicQuestion,
} from './types';
import {
  calculateTheta,
  selectNextDifficulty,
  calculateStandardError,
  estimateIQ,
  calculateTimeDecayScore,
} from './engine/irtEngine';
import { getQuestionByDifficultyAndModule } from './engine/questionBank';

import WelcomeScreen from './components/WelcomeScreen';
import InstructionScreen from './components/InstructionScreen';
import TimerBar from './components/TimerBar';
import WorkingMemoryModule from './components/WorkingMemoryModule';
import ProcessingSpeedModule from './components/ProcessingSpeedModule';
import SpatialLogicModule from './components/SpatialLogicModule';
import TransitionScreen from './components/TransitionScreen';
import ResultsDashboard from './components/ResultsDashboard';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useLanguage } from './i18n/LanguageContext';
import type { TranslationKey } from './i18n/translations';

const MODULE_ORDER: ModuleType[] = ['workingMemory', 'processingSpeed', 'spatialLogic'];
const QUESTIONS_PER_MODULE = 5;

interface AppState {
  phase: Phase;
  currentModuleIndex: number;
  currentQuestionNumber: number;
  currentQuestion: Question | null;
  irtState: IRTState;
  moduleAnswers: Map<ModuleType, AnswerRecord[]>;
  moduleResults: ModuleResult[];
  estimatedIQ: number | null;
  iqRange: [number, number] | null;
  questionStartTime: number | null;
  timerElapsed: number;
  transitionScore: number;
}

const initialIRTState: IRTState = {
  currentTheta: 0,
  standardError: 1.0,
  questionHistory: [],
  consecutiveCorrect: 0,
  consecutiveIncorrect: 0,
};

function createInitialState(): AppState {
  return {
    phase: 'welcome',
    currentModuleIndex: 0,
    currentQuestionNumber: 0,
    currentQuestion: null,
    irtState: { ...initialIRTState },
    moduleAnswers: new Map(),
    moduleResults: [],
    estimatedIQ: null,
    iqRange: null,
    questionStartTime: null,
    timerElapsed: 0,
    transitionScore: 0,
  };
}

function computeModuleResult(module: ModuleType, answers: AnswerRecord[]): ModuleResult {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalResponseTime = answers.reduce((sum, a) => sum + a.responseTimeMs, 0);
  const avgResponseTime = answers.length > 0 ? totalResponseTime / answers.length : 0;
  const rawScore = answers.reduce((sum, a) => sum + a.pointsAwarded, 0);
  const maxPossible = answers.reduce((sum, a) => sum + a.maxPoints, 0);
  const scaledScore = maxPossible > 0 ? (rawScore / maxPossible) * 100 : 0;

  let maxSpan = 0;
  if (module === 'workingMemory') {
    for (const answer of answers) {
      if (answer.isCorrect) {
        const seqLength = answer.rawInput.length;
        if (seqLength > maxSpan) maxSpan = seqLength;
      }
    }
  }

  return {
    moduleName: module,
    questionsAnswered: answers.length,
    correctCount,
    averageResponseTimeMs: Math.round(avgResponseTime),
    maxSpan,
    rawScore: Math.round(rawScore),
    scaledScore: Math.round(scaledScore * 10) / 10,
  };
}

function selectQuestion(module: ModuleType, irtState: IRTState): Question | null {
  const difficulty = selectNextDifficulty(
    irtState.currentTheta,
    irtState.consecutiveCorrect,
    irtState.consecutiveIncorrect
  );
  const seenIds = irtState.questionHistory.map(r => r.questionId);
  const question = getQuestionByDifficultyAndModule(module, difficulty, seenIds);
  if (!question) {
    // Fallback: try adjacent difficulties
    for (let offset = 1; offset <= 4; offset++) {
      for (const dir of [-1, 1]) {
        const d = difficulty + offset * dir;
        if (d >= 1 && d <= 5) {
          const fallback = getQuestionByDifficultyAndModule(module, d as Difficulty, seenIds);
          if (fallback) return fallback;
        }
      }
    }
  }
  return question ?? null;
}

export default function App() {
  const [state, setState] = useState<AppState>(createInitialState);
  const timerRef = useRef<number | null>(null);
  const questionStartRef = useRef<number | null>(null);
  const { t } = useLanguage();

  const currentModule = MODULE_ORDER[state.currentModuleIndex] ?? 'workingMemory';

  // Timer loop using requestAnimationFrame
  const startTimer = useCallback(() => {
    questionStartRef.current = performance.now();
    setState(prev => ({ ...prev, questionStartTime: questionStartRef.current, timerElapsed: 0 }));

    const tick = () => {
      if (questionStartRef.current === null) return;
      const elapsed = performance.now() - questionStartRef.current;
      setState(prev => {
        if (prev.phase !== 'testing' || !prev.currentQuestion) return prev;
        if (elapsed >= prev.currentQuestion.timeLimit) {
          // Time's up — auto-fail
          return prev; // handled by timeout effect
        }
        return { ...prev, timerElapsed: elapsed };
      });
      timerRef.current = requestAnimationFrame(tick);
    };
    timerRef.current = requestAnimationFrame(tick);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      cancelAnimationFrame(timerRef.current);
      timerRef.current = null;
    }
  }, []);



  // Cleanup on unmount
  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  const startModule = useCallback(() => {
    const question = selectQuestion(currentModule, state.irtState);
    setState(prev => ({
      ...prev,
      phase: 'testing',
      currentQuestionNumber: 1,
      currentQuestion: question,
    }));
    startTimer();
  }, [currentModule, state.irtState, startTimer]);

  const handleAnswer = useCallback((rawInput: string) => {
    stopTimer();
    const responseTimeMs = questionStartRef.current
      ? performance.now() - questionStartRef.current
      : 0;
    questionStartRef.current = null;

    setState(prev => {
      if (!prev.currentQuestion) return prev;

      const question = prev.currentQuestion;
      const isTimeout = rawInput === '__TIMEOUT__' || rawInput === '__SKIP__';
      let isCorrect = false;

      if (!isTimeout) {
        if (question.module === 'workingMemory') {
          const wmQ = question as WorkingMemoryQuestion;
          const reversedSequence = [...wmQ.sequence].reverse().join('').toUpperCase();
          isCorrect = rawInput.toUpperCase().replace(/[\s,]/g, '') === reversedSequence;
        } else if (question.module === 'processingSpeed') {
          const psQ = question as ProcessingSpeedQuestion;
          isCorrect = parseInt(rawInput, 10) === psQ.correctIndex;
        } else if (question.module === 'spatialLogic') {
          const slQ = question as SpatialLogicQuestion;
          isCorrect = parseInt(rawInput, 10) === slQ.correctIndex;
        }
      }

      const pointsAwarded = isCorrect
        ? calculateTimeDecayScore(responseTimeMs, question.timeLimit, question.maxPoints)
        : 0;

      const record: AnswerRecord = {
        questionId: question.id,
        module: question.module,
        difficulty: question.difficulty,
        isCorrect,
        responseTimeMs: Math.round(responseTimeMs),
        pointsAwarded: Math.round(pointsAwarded),
        maxPoints: question.maxPoints,
        rawInput: isTimeout ? '' : rawInput,
      };

      const newHistory = [...prev.irtState.questionHistory, record];
      const newTheta = calculateTheta(newHistory);
      const newSE = calculateStandardError(newHistory);
      const newConsCorrect = isCorrect ? prev.irtState.consecutiveCorrect + 1 : 0;
      const newConsIncorrect = !isCorrect ? prev.irtState.consecutiveIncorrect + 1 : 0;

      const newIRTState: IRTState = {
        currentTheta: newTheta,
        standardError: newSE,
        questionHistory: newHistory,
        consecutiveCorrect: newConsCorrect,
        consecutiveIncorrect: newConsIncorrect,
      };

      // Update module answers
      const newModuleAnswers = new Map(prev.moduleAnswers);
      const moduleKey = MODULE_ORDER[prev.currentModuleIndex];
      const existing = newModuleAnswers.get(moduleKey) ?? [];
      newModuleAnswers.set(moduleKey, [...existing, record]);

      const nextQuestionNumber = prev.currentQuestionNumber + 1;

      // Check if module is complete
      if (nextQuestionNumber > QUESTIONS_PER_MODULE) {
        const moduleAnswerList = newModuleAnswers.get(moduleKey) ?? [];
        const moduleResult = computeModuleResult(moduleKey, moduleAnswerList);
        const newModuleResults = [...prev.moduleResults, moduleResult];
        const moduleScore = moduleResult.scaledScore;

        // Check if all modules are complete
        if (prev.currentModuleIndex >= MODULE_ORDER.length - 1) {
          const iqResult = estimateIQ(newTheta);
          return {
            ...prev,
            phase: 'results' as Phase,
            irtState: newIRTState,
            moduleAnswers: newModuleAnswers,
            moduleResults: newModuleResults,
            estimatedIQ: iqResult.estimate,
            iqRange: iqResult.range,
            currentQuestion: null,
            transitionScore: moduleScore,
          };
        }

        // Transition to next module
        return {
          ...prev,
          phase: 'transition' as Phase,
          irtState: newIRTState,
          moduleAnswers: newModuleAnswers,
          moduleResults: newModuleResults,
          currentQuestion: null,
          transitionScore: moduleScore,
        };
      }

      // Next question in same module
      const nextQuestion = selectQuestion(MODULE_ORDER[prev.currentModuleIndex], newIRTState);

      return {
        ...prev,
        irtState: newIRTState,
        moduleAnswers: newModuleAnswers,
        currentQuestionNumber: nextQuestionNumber,
        currentQuestion: nextQuestion ?? prev.currentQuestion,
        timerElapsed: 0,
      };
    });

    // Start timer for next question (if still in testing phase)
    // Small delay to allow state update
    setTimeout(() => {
      setState(prev => {
        if (prev.phase === 'testing' && prev.currentQuestion) {
          startTimer();
        }
        return prev;
      });
    }, 50);
  }, [stopTimer, startTimer]);

  // Timeout handler
  useEffect(() => {
    if (
      state.phase === 'testing' &&
      state.currentQuestion &&
      state.timerElapsed >= state.currentQuestion.timeLimit
    ) {
      stopTimer();
      handleAnswer('__TIMEOUT__');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.timerElapsed, state.phase, state.currentQuestion, handleAnswer]);

  const handleBeginTest = useCallback(() => {
    setState(prev => ({
      ...prev,
      phase: 'instructions',
      currentModuleIndex: 0,
    }));
  }, []);

  const handleStartModule = useCallback(() => {
    startModule();
  }, [startModule]);

  const handleTransitionContinue = useCallback(() => {
    setState(prev => {
      const nextModuleIndex = prev.currentModuleIndex + 1;
      return {
        ...prev,
        phase: 'instructions' as Phase,
        currentModuleIndex: nextModuleIndex,
        currentQuestionNumber: 0,
      };
    });
  }, []);

  const handleRetake = useCallback(() => {
    stopTimer();
    setState(createInitialState());
  }, [stopTimer]);

  const handleWMAnswer = useCallback((answer: string) => {
    handleAnswer(answer);
  }, [handleAnswer]);

  const handlePSAnswer = useCallback((answerIndex: number) => {
    handleAnswer(String(answerIndex));
  }, [handleAnswer]);

  const handleSLAnswer = useCallback((answerIndex: number) => {
    handleAnswer(String(answerIndex));
  }, [handleAnswer]);

  const handleSkip = useCallback(() => {
    handleAnswer('__SKIP__');
  }, [handleAnswer]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans relative">
      <LanguageSwitcher />
      {/* Timer bar — visible only during testing */}
      {state.phase === 'testing' && state.currentQuestion && (
        <TimerBar
          elapsed={state.timerElapsed}
          total={state.currentQuestion.timeLimit}
          isWarning={state.timerElapsed / state.currentQuestion.timeLimit > 0.75}
        />
      )}

      {/* Main content area */}
      <main className="flex items-center justify-center min-h-screen px-4">
        {state.phase === 'welcome' && (
          <WelcomeScreen onStart={handleBeginTest} />
        )}

        {state.phase === 'instructions' && (
          <InstructionScreen
            module={currentModule}
            onStart={handleStartModule}
          />
        )}

        {state.phase === 'testing' && state.currentQuestion && (
          <div className="w-full max-w-3xl animate-fade-in">
            {/* Question counter */}
            <div className="text-center mb-8">
              <span className="text-xs tracking-widest uppercase text-neutral-500">
                {t(`module.${currentModule}` as TranslationKey)} — {t('question.counter', { current: state.currentQuestionNumber, total: QUESTIONS_PER_MODULE })}
              </span>
            </div>

            {state.currentQuestion.module === 'workingMemory' && (
              <WorkingMemoryModule
                question={state.currentQuestion as WorkingMemoryQuestion}
                onAnswer={handleWMAnswer}
                onSkip={handleSkip}
                timeRemaining={Math.max(0, state.currentQuestion.timeLimit - state.timerElapsed)}
                totalTime={state.currentQuestion.timeLimit}
              />
            )}

            {state.currentQuestion.module === 'processingSpeed' && (
              <ProcessingSpeedModule
                question={state.currentQuestion as ProcessingSpeedQuestion}
                onAnswer={handlePSAnswer}
                onSkip={handleSkip}
                timeRemaining={Math.max(0, state.currentQuestion.timeLimit - state.timerElapsed)}
                totalTime={state.currentQuestion.timeLimit}
              />
            )}

            {state.currentQuestion.module === 'spatialLogic' && (
              <SpatialLogicModule
                question={state.currentQuestion as SpatialLogicQuestion}
                onAnswer={handleSLAnswer}
                onSkip={handleSkip}
                timeRemaining={Math.max(0, state.currentQuestion.timeLimit - state.timerElapsed)}
                totalTime={state.currentQuestion.timeLimit}
              />
            )}
          </div>
        )}

        {state.phase === 'transition' && (
          <TransitionScreen
            fromModule={t(`module.${MODULE_ORDER[state.currentModuleIndex]}` as TranslationKey)}
            toModule={
              state.currentModuleIndex + 1 < MODULE_ORDER.length
                ? t(`module.${MODULE_ORDER[state.currentModuleIndex + 1]}` as TranslationKey)
                : ''
            }
            score={state.transitionScore}
            onContinue={handleTransitionContinue}
          />
        )}

        {state.phase === 'results' && (
          <ResultsDashboard
            moduleResults={state.moduleResults}
            estimatedIQ={state.estimatedIQ}
            iqRange={state.iqRange}
            answers={state.irtState.questionHistory}
            onRetake={handleRetake}
          />
        )}
      </main>
    </div>
  );
}
