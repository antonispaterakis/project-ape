import React from 'react';

const WelcomeScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const modules = [
    {
      id: 'module-working-memory',
      title: 'Working Memory',
      description: 'Recall and reverse sequences of increasing complexity',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="8" height="8" rx="2" className="fill-indigo-400/30 stroke-indigo-400" strokeWidth="1.5" />
          <rect x="14" y="6" width="8" height="8" rx="2" className="fill-indigo-400/30 stroke-indigo-400" strokeWidth="1.5" />
          <rect x="24" y="6" width="4" height="8" rx="2" className="fill-indigo-400/10 stroke-indigo-400/50" strokeWidth="1.5" />
          <path d="M8 20 L16 24 L24 20" className="stroke-indigo-400" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M8 24 L16 28 L24 24" className="stroke-indigo-400/50" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'module-processing-speed',
      title: 'Processing Speed',
      description: 'Rapid pattern recognition and quick decision-making',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" className="stroke-emerald-400/50" strokeWidth="1.5" fill="none" />
          <circle cx="16" cy="16" r="6" className="stroke-emerald-400" strokeWidth="1.5" fill="none" />
          <path d="M16 5V8M16 24V27M5 16H8M24 16H27" className="stroke-emerald-400/30" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 12L18 16L16 17L14 16Z" className="fill-emerald-400" />
        </svg>
      ),
    },
    {
      id: 'module-spatial-logic',
      title: 'Spatial Logic',
      description: 'Identify patterns in complex visual arrangements',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="10" height="10" rx="2" className="stroke-amber-400" strokeWidth="1.5" fill="none" />
          <rect x="18" y="4" width="10" height="10" rx="2" className="stroke-amber-400/50" strokeWidth="1.5" fill="none" />
          <rect x="4" y="18" width="10" height="10" rx="2" className="stroke-amber-400/50" strokeWidth="1.5" fill="none" />
          <rect x="18" y="18" width="10" height="10" rx="2" className="stroke-amber-400" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
          <text x="23" y="25" textAnchor="middle" className="fill-amber-400" fontSize="10" fontWeight="bold">?</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-2xl w-full animate-fade-in px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse-subtle" />
          <span className="text-xs font-medium text-indigo-300 tracking-wider uppercase">
            Adaptive Assessment
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-light text-neutral-100 tracking-tight mb-4">
          Cognitive Assessment
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed max-w-lg mx-auto">
          A psychometrically calibrated evaluation across three cognitive domains.
          Difficulty adapts in real-time to your performance.
        </p>
      </div>

      {/* Module Preview Cards */}
      <div className="grid gap-4 mb-12">
        {modules.map((mod, index) => (
          <div
            key={mod.id}
            id={mod.id}
            className="group flex items-start gap-5 p-6 rounded-2xl bg-neutral-900 border border-neutral-800 transition-all duration-300 hover:border-neutral-700"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center transition-colors duration-300 group-hover:bg-neutral-700">
              {mod.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-neutral-200 mb-1">{mod.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{mod.description}</p>
            </div>
            <div className="flex-shrink-0 mt-1">
              <div className="w-2 h-2 rounded-full bg-neutral-700" />
            </div>
          </div>
        ))}
      </div>

      {/* Info & CTA */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-6 text-sm text-neutral-500 mb-8">
          <span className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="6" className="stroke-neutral-500" strokeWidth="1.2" />
              <path d="M7 4V7.5L9.5 9" className="stroke-neutral-500" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            ~15 minutes
          </span>
          <span className="w-px h-4 bg-neutral-800" />
          <span>3 modules</span>
          <span className="w-px h-4 bg-neutral-800" />
          <span>Adaptive difficulty</span>
        </div>

        <button
          id="begin-assessment-btn"
          onClick={onStart}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] hover:from-indigo-500 hover:to-indigo-400 active:scale-[0.98] cursor-pointer"
        >
          Begin Assessment
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <p className="mt-6 text-xs text-neutral-600">
          Ensure a quiet environment and a stable connection for accurate results.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
