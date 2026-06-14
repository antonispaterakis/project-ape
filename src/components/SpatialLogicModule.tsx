import React, { useState, useCallback } from 'react';
import type { SpatialLogicQuestion } from '../types';

interface SpatialLogicModuleProps {
  question: SpatialLogicQuestion;
  onAnswer: (answerIndex: number) => void;
  timeRemaining: number;
  totalTime: number;
}

const SpatialLogicModule: React.FC<SpatialLogicModuleProps> = ({
  question,
  onAnswer,
  timeRemaining,
}) => {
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
      {/* 3x3 Matrix Grid */}
      <div id="matrix-grid" className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 mb-6">
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          {question.gridItems.map((row, rowIndex) =>
            row.map((cell, colIndex) => {
              const isMissing = cell === '?';

              return (
                <div
                  key={`cell-${rowIndex}-${colIndex}`}
                  id={`cell-${rowIndex}-${colIndex}`}
                  className={`
                    aspect-square rounded-xl flex items-center justify-center text-2xl transition-all duration-300
                    ${
                      isMissing
                        ? 'border-2 border-dashed border-amber-500/50 bg-amber-500/5'
                        : 'bg-neutral-800 border border-neutral-700'
                    }
                  `}
                >
                  {isMissing ? (
                    <span className="text-amber-400 text-xl font-bold animate-pulse-subtle">
                      ?
                    </span>
                  ) : (
                    <span className="text-neutral-200">{cell}</span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          return (
            <button
              key={`${question.id}-opt-${index}`}
              id={`spatial-option-${index}`}
              onClick={() => handleSelect(index)}
              className={`
                flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 cursor-pointer
                ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/30'
                    : 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                }
              `}
            >
              <span className="text-xl text-neutral-200">{option}</span>
              <span className={`
                text-[10px] font-semibold
                ${isSelected ? 'text-amber-400' : 'text-neutral-600'}
                transition-colors duration-300
              `}>
                {optionLabels[index]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Confirm */}
      <div className="text-center">
        {selectedIndex !== null ? (
          <button
            id="confirm-spatial-btn"
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-amber-600 text-white text-sm font-medium transition-all duration-300 hover:bg-amber-500 hover:scale-[1.02] active:scale-[0.98] animate-fade-in-fast cursor-pointer"
          >
            Confirm Answer
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : (
          <p className="text-sm text-neutral-600">Select the missing piece</p>
        )}

        <div className="mt-4">
          <span className="text-xs text-neutral-600">
            {Math.ceil(timeRemaining / 1000)}s remaining
          </span>
        </div>
      </div>
    </div>
  );
};

export default SpatialLogicModule;
