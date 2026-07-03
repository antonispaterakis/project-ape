import React from 'react';
import type { ModuleType } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface InstructionScreenProps {
  module: ModuleType;
  onStart: () => void;
}

const moduleConfig: Record<
  ModuleType,
  {
    titleKey: string;
    subtitle: string;
    instructionKeys: string[];
    accentClass: string;
    dotClass: string;
    borderClass: string;
  }
> = {
  workingMemory: {
    titleKey: 'module.workingMemory',
    subtitle: 'Digit Span — Reverse Recall',
    instructionKeys: ['instruction.wm.1', 'instruction.wm.2'],
    accentClass: 'text-indigo-400',
    dotClass: 'bg-indigo-400',
    borderClass: 'border-indigo-500/20',
  },
  processingSpeed: {
    titleKey: 'module.processingSpeed',
    subtitle: 'Rapid Pattern Recognition',
    instructionKeys: ['instruction.ps.1', 'instruction.ps.2'],
    accentClass: 'text-emerald-400',
    dotClass: 'bg-emerald-400',
    borderClass: 'border-emerald-500/20',
  },
  spatialLogic: {
    titleKey: 'module.spatialLogic',
    subtitle: 'Matrix Reasoning',
    instructionKeys: ['instruction.sl.1', 'instruction.sl.2'],
    accentClass: 'text-amber-400',
    dotClass: 'bg-amber-400',
    borderClass: 'border-amber-500/20',
  },
};

const InstructionScreen: React.FC<InstructionScreenProps> = ({ module, onStart }) => {
  const { t } = useLanguage();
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
          {t('instruction.title', { 
            number: Object.keys(moduleConfig).indexOf(module) + 1, 
            name: t(config.titleKey) 
          })}
        </h2>
      </div>

      {/* Instructions */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 mb-8">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-5">
          What to expect
        </h3>
        <ul className="space-y-4">
          {config.instructionKeys.map((key, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-800 flex items-center justify-center mt-0.5">
                <span className="text-[10px] font-medium text-neutral-500">
                  {index + 1}
                </span>
              </span>
              <span className="text-sm text-neutral-300 leading-relaxed">
                {t(key)}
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
          {t('instruction.button')}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default InstructionScreen;
