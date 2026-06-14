import React from 'react';

interface TransitionScreenProps {
  fromModule: string;
  toModule: string;
  score: number;
  onContinue: () => void;
}

const moduleDisplayNames: Record<string, string> = {
  workingMemory: 'Working Memory',
  processingSpeed: 'Processing Speed',
  spatialLogic: 'Spatial Logic',
};

const TransitionScreen: React.FC<TransitionScreenProps> = ({
  fromModule,
  toModule,
  score,
  onContinue,
}) => {
  const fromName = moduleDisplayNames[fromModule] || fromModule;
  const toName = moduleDisplayNames[toModule] || toModule;

  // Score ring (0–100)
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (): string => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-indigo-400';
    if (score >= 40) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getStrokeColor = (): string => {
    if (score >= 80) return '#34d399';
    if (score >= 60) return '#818cf8';
    if (score >= 40) return '#fbbf24';
    return '#fb7185';
  };

  return (
    <div className="min-h-svh flex items-center justify-center px-4 py-12">
      <div className="max-w-sm w-full text-center animate-fade-in">
        {/* Completion Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 6L5 8.5L9.5 3.5" className="stroke-emerald-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-xs font-medium text-emerald-300 tracking-wider uppercase">
            Module Complete
          </span>
        </div>

        <h2 className="text-2xl font-light text-neutral-100 mb-2">
          {fromName}
        </h2>
        <p className="text-sm text-neutral-500 mb-10">Module finished</p>

        {/* Score Ring */}
        <div id="score-display" className="relative inline-flex items-center justify-center mb-10">
          <svg width="120" height="120" viewBox="0 0 100 100" className="-rotate-90">
            {/* Background ring */}
            <circle
              cx="50" cy="50" r="40"
              fill="none"
              stroke="#262626"
              strokeWidth="6"
            />
            {/* Score ring */}
            <circle
              cx="50" cy="50" r="40"
              fill="none"
              stroke={getStrokeColor()}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-light ${getScoreColor()}`}>{score}</span>
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider">Score</span>
          </div>
        </div>

        {/* Next Module Indicator */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8">
          <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Up Next</p>
          <p className="text-lg font-light text-neutral-200">{toName}</p>
        </div>

        {/* Continue Button */}
        <button
          id="continue-btn"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-neutral-100 text-neutral-900 font-medium text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] hover:bg-white active:scale-[0.98] cursor-pointer"
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TransitionScreen;
