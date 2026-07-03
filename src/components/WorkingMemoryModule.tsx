import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { WorkingMemoryQuestion } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface WorkingMemoryModuleProps {
  question: WorkingMemoryQuestion;
  onAnswer: (answer: string) => void;
  onSkip?: () => void;
  timeRemaining: number;
  totalTime: number;
}

type InternalPhase = 'showing' | 'input';

const WorkingMemoryModule: React.FC<WorkingMemoryModuleProps> = ({
  question,
  onAnswer,
  onSkip,
  timeRemaining,
}) => {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<InternalPhase>('showing');
  const [displayCountdown, setDisplayCountdown] = useState<number>(
    Math.ceil(question.sequenceDisplayTime / 1000)
  );
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const questionIdRef = useRef(question.id);

  // Reset state when question changes
  useEffect(() => {
    if (questionIdRef.current !== question.id) {
      questionIdRef.current = question.id;
      setPhase('showing');
      setDisplayCountdown(Math.ceil(question.sequenceDisplayTime / 1000));
      setInputValue('');
    }
  }, [question.id, question.sequenceDisplayTime]);

  // Display countdown timer
  useEffect(() => {
    if (phase !== 'showing') return;

    const interval = setInterval(() => {
      setDisplayCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, question.id]);

  // Auto-transition from showing to input after sequenceDisplayTime
  useEffect(() => {
    if (phase !== 'showing') return;

    const timer = setTimeout(() => {
      setPhase('input');
    }, question.sequenceDisplayTime);

    return () => clearTimeout(timer);
  }, [phase, question.sequenceDisplayTime, question.id]);

  // Focus input when entering input phase
  useEffect(() => {
    if (phase === 'input' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [phase]);

  const handleSubmit = useCallback(() => {
    if (inputValue.trim()) {
      onAnswer(inputValue.trim());
      setInputValue('');
    }
  }, [inputValue, onAnswer]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <div className="max-w-lg w-full mx-auto">
      {phase === 'showing' ? (
        /* Phase 1: Display Sequence */
        <div className="animate-fade-in" key={`showing-${question.id}`}>
          {/* Countdown overlay */}
          <div className="text-center mb-8">
            <span className="text-sm text-neutral-400 animate-pulse-subtle">
              Memorize...
            </span>
            <span className="ml-2 text-sm font-mono text-neutral-500">
              {displayCountdown}s
            </span>
          </div>

          {/* Sequence display */}
          <div id="sequence-display" className="flex items-center justify-center gap-3 flex-wrap">
            {question.sequence.map((item, index) => (
              <div
                key={`${question.id}-seq-${index}`}
                className="w-16 h-16 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center transition-all duration-300"
                style={{
                  animationDelay: `${index * 120}ms`,
                  animation: 'slide-up 0.4s ease-out both',
                }}
              >
                <span className="text-2xl font-medium text-neutral-100">{item}</span>
              </div>
            ))}
          </div>

          {/* Internal progress */}
          <div className="mt-10 max-w-xs mx-auto">
            <div className="h-0.5 bg-neutral-800 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-indigo-500/50 transition-all duration-1000 ease-linear"
                style={{ width: `${(displayCountdown / Math.ceil(question.sequenceDisplayTime / 1000)) * 100}%` }}
              />
            </div>
            
            {onSkip && (
              <div className="text-center">
                <button
                  onClick={onSkip}
                  className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  {t('action.skip' as TranslationKey)}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Phase 2: Input */
        <div className="animate-fade-in" key={`input-${question.id}`}>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
            {/* Placeholder for hidden sequence */}
            <div className="flex items-center justify-center gap-3 mb-8">
              {question.sequence.map((_, index) => (
                <div
                  key={`${question.id}-hidden-${index}`}
                  className="w-10 h-10 rounded-lg bg-neutral-800/50 border border-neutral-700/50 flex items-center justify-center"
                >
                  <span className="text-neutral-600 text-sm">•</span>
                </div>
              ))}
            </div>

            {/* Hint */}
            <p id="reverse-hint" className="text-center text-sm text-neutral-400 mb-6">
              Enter the sequence in{' '}
              <span className="text-indigo-400 font-medium">reverse</span> order
            </p>

            {/* Input */}
            <div className="flex gap-3">
              <input
                ref={inputRef}
                id="sequence-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('module.wm.input.placeholder')}
                autoComplete="off"
                className="flex-1 px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 text-center text-lg font-mono tracking-widest placeholder:text-neutral-600 placeholder:text-sm placeholder:font-sans placeholder:tracking-normal focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-300"
              />
              <button
                id="submit-answer-btn"
                onClick={handleSubmit}
                disabled={!inputValue.trim()}
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-medium transition-all duration-300 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                {t('module.wm.button')}
              </button>
            </div>
          </div>

          {/* Timer context */}
          <div className="mt-4 flex flex-col items-center gap-3">
            {onSkip && (
              <button
                onClick={onSkip}
                className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                {t('action.skip' as TranslationKey)}
              </button>
            )}
            <span className="text-xs text-neutral-600">
              {timeRemaining <= 0 ? t('time.up') : `${Math.ceil(timeRemaining / 1000)}s remaining`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkingMemoryModule;
