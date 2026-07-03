import React, { useState, useCallback } from 'react';
import type { ProcessingSpeedQuestion } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface ProcessingSpeedModuleProps {
  question: ProcessingSpeedQuestion;
  onAnswer: (answerIndex: number) => void;
  onSkip?: () => void;
  timeRemaining: number;
  totalTime: number;
}

const ProcessingSpeedModule: React.FC<ProcessingSpeedModuleProps> = ({
  question,
  onAnswer,
  onSkip,
  timeRemaining,
}) => {
  const { t, language } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSelect = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const handleConfirm = useCallback(() => {
    if (selectedIndex !== null) {
      onAnswer(selectedIndex);
      setSelectedIndex(null);
    }
  }, [selectedIndex, onAnswer]);

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-lg w-full mx-auto animate-fade-in" key={question.id}>
      {/* Question Prompt */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 mb-6">
        <p id="question-prompt" className="text-xl text-neutral-100 text-center leading-relaxed font-light">
          {question.prompt[language]}
        </p>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          return (
            <button
              key={`${question.id}-opt-${index}`}
              id={`option-${index}`}
              onClick={() => handleSelect(index)}
              className={`
                relative p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer
                ${
                  isSelected
                    ? 'bg-indigo-500/10 border-indigo-500 ring-2 ring-indigo-500/30'
                    : 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750'
                }
              `}
            >
              <span className={`
                inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-semibold mr-3
                ${isSelected ? 'bg-indigo-500 text-white' : 'bg-neutral-700 text-neutral-400'}
                transition-colors duration-300
              `}>
                {optionLabels[index]}
              </span>
              <span className={`text-sm ${isSelected ? 'text-neutral-100' : 'text-neutral-300'} transition-colors duration-300`}>
                {option}
              </span>
            </button>
          );
        })}
      </div>

      {/* Confirm Button */}
      <div className="text-center">
        {selectedIndex !== null ? (
          <button
            id="confirm-answer-btn"
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-emerald-600 text-white text-sm font-medium transition-all duration-300 hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] animate-fade-in-fast cursor-pointer"
          >
            Confirm Answer
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : (
          <p className="text-sm text-neutral-600">{t('module.ps.select')}</p>
        )}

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
            {timeRemaining > 0 ? `${Math.ceil(timeRemaining / 1000)}s remaining` : t('time.up')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProcessingSpeedModule;
