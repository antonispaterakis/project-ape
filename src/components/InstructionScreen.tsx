import React from 'react';
import type { ModuleType } from '../types';

interface InstructionScreenProps {
  module: ModuleType;
  onStart: () => void;
}

const moduleConfig: Record<
  ModuleType,
  {
    title: string;
    subtitle: string;
    instructions: string[];
    accentClass: string;
    dotClass: string;
    borderClass: string;
  }
> = {
  workingMemory: {
    title: 'Working Memory',
    subtitle: 'Digit Span — Reverse Recall',
    instructions: [
      'A sequence of characters will appear on screen for a brief moment',
      'Memorize the entire sequence carefully',
      'After the sequence disappears, type it back in REVERSE order',
      'Sequences get longer as you answer correctly',
      'Speed matters — but accuracy matters more',
    ],
    accentClass: 'text-indigo-400',
    dotClass: 'bg-indigo-400',
    borderClass: 'border-indigo-500/20',
  },
  processingSpeed: {
    title: 'Processing Speed',
    subtitle: 'Rapid Pattern Recognition',
    instructions: [
      'A question or pattern will appear with four possible answers',
      'Select the correct answer as quickly as you can',
      'Each question has a time limit — watch the timer bar',
      'Questions increase in difficulty based on your accuracy',
      'Both speed and correctness contribute to your score',
    ],
    accentClass: 'text-emerald-400',
    dotClass: 'bg-emerald-400',
    borderClass: 'border-emerald-500/20',
  },
  spatialLogic: {
    title: 'Spatial Logic',
    subtitle: 'Matrix Reasoning',
    instructions: [
      'A 3×3 grid of symbols will be shown with one cell missing',
      'Identify the pattern across rows and columns',
      'Select the symbol that correctly completes the grid',
      'Patterns involve rotations, sequences, and transformations',
      'Take your time to analyze — but remember the time limit',
    ],
    accentClass: 'text-amber-400',
    dotClass: 'bg-amber-400',
    borderClass: 'border-amber-500/20',
  },
};

const InstructionScreen: React.FC<InstructionScreenProps> = ({ module, onStart }) => {
  const config = moduleConfig[module];

  return (
    <div className="max-w-lg w-full animate-fade-in px-4 py-12">
      {/* Module Badge */}
      <div className="text-center mb-10">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border ${config.borderClass} mb-6`}
        >
          <div className={`w-1.5 h-1.5 rounded-full ${config.dotClass} animate-pulse-subtle`} />
          <span className={`text-xs font-medium ${config.accentClass} tracking-wider uppercase`}>
            {config.subtitle}
          </span>
        </div>
        <h2 className="text-3xl font-light text-neutral-100 tracking-tight">
          {config.title}
        </h2>
      </div>

      {/* Instructions */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 mb-8">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-5">
          What to expect
        </h3>
        <ul className="space-y-4">
          {config.instructions.map((instruction, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-800 flex items-center justify-center mt-0.5">
                <span className="text-[10px] font-medium text-neutral-500">
                  {index + 1}
                </span>
              </span>
              <span className="text-sm text-neutral-300 leading-relaxed">
                {instruction}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Ready Button */}
      <div className="text-center">
        <button
          id="ready-btn"
          onClick={onStart}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-neutral-100 text-neutral-900 font-medium text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] hover:bg-white active:scale-[0.98] cursor-pointer"
        >
          I'm Ready
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default InstructionScreen;
