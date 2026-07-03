import React, { useMemo } from 'react';
import type { ModuleResult, AnswerRecord } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ResultsDashboardProps {
  moduleResults: ModuleResult[];
  estimatedIQ: number | null;
  iqRange: [number, number] | null;
  answers: AnswerRecord[];
  onRetake: () => void;
}

// ── Helper: Normal distribution PDF ────────────────────────────────────────
function normalPDF(x: number, mean: number, sd: number): number {
  const exp = -0.5 * Math.pow((x - mean) / sd, 2);
  return (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(exp);
}

// ── Sub-components ─────────────────────────────────────────────────────────

const BellCurve: React.FC<{ iq: number }> = ({ iq }) => {
  const width = 400;
  const height = 120;
  const padX = 20;
  const padY = 10;
  const plotW = width - 2 * padX;
  const plotH = height - 2 * padY;

  const mean = 100;
  const sd = 15;
  const minIQ = 55;
  const maxIQ = 145;

  const points: string[] = [];
  for (let i = 0; i <= plotW; i++) {
    const iqVal = minIQ + (i / plotW) * (maxIQ - minIQ);
    const pdf = normalPDF(iqVal, mean, sd);
    const y = padY + plotH - (pdf / normalPDF(mean, mean, sd)) * plotH;
    points.push(`${padX + i},${y}`);
  }

  const markerX = padX + ((iq - minIQ) / (maxIQ - minIQ)) * plotW;
  const markerPDF = normalPDF(iq, mean, sd);
  const markerY = padY + plotH - (markerPDF / normalPDF(mean, mean, sd)) * plotH;

  // SD zone boundaries (as x positions)
  const sdZones = [-2, -1, 0, 1, 2].map(z => ({
    x: padX + ((mean + z * sd - minIQ) / (maxIQ - minIQ)) * plotW,
    label: `${mean + z * sd}`,
  }));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-md mx-auto" aria-label="IQ distribution bell curve">
      {/* Fill under curve */}
      <polygon
        points={`${padX},${padY + plotH} ${points.join(' ')} ${padX + plotW},${padY + plotH}`}
        fill="url(#bellGradient)"
        opacity="0.15"
      />
      {/* Curve line */}
      <polyline
        points={points.join(' ')}
        fill="none"
        stroke="#818cf8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* SD grid lines */}
      {sdZones.map((zone, i) => (
        <g key={i}>
          <line
            x1={zone.x} y1={padY}
            x2={zone.x} y2={padY + plotH}
            stroke="#404040"
            strokeWidth="0.5"
            strokeDasharray="2 3"
          />
          <text
            x={zone.x} y={padY + plotH + 10}
            textAnchor="middle"
            className="fill-neutral-600"
            fontSize="8"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {zone.label}
          </text>
        </g>
      ))}
      {/* User marker */}
      <line
        x1={markerX} y1={markerY}
        x2={markerX} y2={padY + plotH}
        stroke="#6366f1"
        strokeWidth="2"
      />
      <circle cx={markerX} cy={markerY} r="4" fill="#6366f1" stroke="#0a0a0a" strokeWidth="2" />
      <text
        x={markerX} y={markerY - 8}
        textAnchor="middle"
        className="fill-indigo-400"
        fontSize="10"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {iq}
      </text>
      <defs>
        <linearGradient id="bellGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const ModuleCard: React.FC<{
  result: ModuleResult;
  accentColor: string;
  label: string;
  metric: string;
  metricValue: string;
}> = ({ result, accentColor, label, metric, metricValue }) => {
  const { t } = useLanguage();
  const accuracy = result.questionsAnswered > 0
    ? Math.round((result.correctCount / result.questionsAnswered) * 100)
    : 0;

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 rounded-full ${accentColor}`} />
        <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">{label}</h3>
      </div>

      {/* Primary metric */}
      <p className="text-3xl font-light text-neutral-100 mb-1">{metricValue}</p>
      <p className="text-xs text-neutral-500 mb-4">{metric}</p>

      {/* Accuracy bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-neutral-500">Accuracy</span>
          <span className="text-neutral-300">{accuracy}%</span>
        </div>
        <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${accentColor.replace('bg-', 'bg-')}`}
            style={{ width: `${accuracy}%` }}
          />
        </div>
      </div>

      {/* Score */}
      <div className="mt-4 pt-4 border-t border-neutral-800 flex justify-between text-xs">
        <span className="text-neutral-500">{t('results.table.scaled')}</span>
        <span className="text-neutral-300">{Math.round(result.scaledScore)}/100</span>
      </div>
    </div>
  );
};

const ResponseTimeLine: React.FC<{ answers: AnswerRecord[] }> = ({ answers }) => {
  if (answers.length === 0) return null;

  const width = 400;
  const height = 100;
  const padX = 30;
  const padY = 15;
  const plotW = width - 2 * padX;
  const plotH = height - 2 * padY;

  const times = answers.map(a => a.responseTimeMs / 1000);
  const maxTime = Math.max(...times, 10);

  const points = times.map((t, i) => {
    const x = padX + (i / Math.max(times.length - 1, 1)) * plotW;
    const y = padY + plotH - (t / maxTime) * plotH;
    return { x, y, correct: answers[i].isCorrect };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" aria-label="Response time chart">
      {/* Y-axis labels */}
      {[0, maxTime / 2, maxTime].map((val, i) => {
        const y = padY + plotH - (val / maxTime) * plotH;
        return (
          <text key={i} x={padX - 5} y={y + 3} textAnchor="end" className="fill-neutral-600" fontSize="8" fontFamily="Inter, system-ui, sans-serif">
            {val.toFixed(0)}s
          </text>
        );
      })}
      {/* Grid lines */}
      <line x1={padX} y1={padY} x2={padX} y2={padY + plotH} stroke="#262626" strokeWidth="0.5" />
      <line x1={padX} y1={padY + plotH} x2={padX + plotW} y2={padY + plotH} stroke="#262626" strokeWidth="0.5" />
      {/* Line */}
      <path d={linePath} fill="none" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Data points */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3"
          fill={p.correct ? '#34d399' : '#f87171'}
          stroke="#0a0a0a"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
};

// ── Main Dashboard ─────────────────────────────────────────────────────────

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  moduleResults,
  estimatedIQ,
  iqRange,
  answers,
  onRetake,
}) => {
  const { t } = useLanguage();
  const wmResult = moduleResults.find(r => r.moduleName === 'workingMemory');
  const psResult = moduleResults.find(r => r.moduleName === 'processingSpeed');
  const slResult = moduleResults.find(r => r.moduleName === 'spatialLogic');

  const avgResponseTime = useMemo(() => {
    if (answers.length === 0) return 0;
    return answers.reduce((sum, a) => sum + a.responseTimeMs, 0) / answers.length / 1000;
  }, [answers]);

  const totalCorrect = answers.filter(a => a.isCorrect).length;
  const totalQuestions = answers.length;

  return (
    <div className="w-full max-w-4xl animate-fade-in py-12 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 1V11M1 6H11" className="stroke-indigo-400" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-xs font-medium text-indigo-300 tracking-wider uppercase">
            Assessment Complete
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-light text-neutral-100 tracking-tight">
          {t('results.title')}
        </h1>
      </div>

      {/* IQ Score */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 md:p-12 mb-8 text-center">
        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
          {iqRange ? t('results.iq.range') : t('results.iq.title')}
        </p>
        {iqRange ? (
          <p className="text-5xl md:text-6xl font-light tracking-tight text-neutral-100 mb-2">
            {iqRange[0]}
            <span className="text-neutral-600 mx-3">—</span>
            {iqRange[1]}
          </p>
        ) : (
          <p className="text-5xl font-light text-neutral-100 mb-2">
            {estimatedIQ ?? '—'}
          </p>
        )}
        <p className="text-xs text-neutral-500 mb-8">
          Mean: 100 · SD: 15 · 95% Confidence Interval
        </p>

        {/* Bell Curve */}
        {estimatedIQ !== null && <BellCurve iq={estimatedIQ} />}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 text-center">
          <p className="text-2xl font-light text-neutral-100">{totalCorrect}/{totalQuestions}</p>
          <p className="text-xs text-neutral-500 mt-1">{t('results.table.raw')}</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 text-center">
          <p className="text-2xl font-light text-neutral-100">{avgResponseTime.toFixed(1)}s</p>
          <p className="text-xs text-neutral-500 mt-1">{t('results.table.time')}</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 text-center">
          <p className="text-2xl font-light text-neutral-100">{wmResult?.maxSpan || t('results.table.span.na')}</p>
          <p className="text-xs text-neutral-500 mt-1">{t('results.table.span')}</p>
        </div>
      </div>

      {/* Module Breakdown */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {psResult && (
          <ModuleCard
            result={psResult}
            accentColor="bg-emerald-400"
            label={t('module.processingSpeed')}
            metric="Pattern Recognition Accuracy"
            metricValue={`${Math.round((psResult.correctCount / Math.max(psResult.questionsAnswered, 1)) * 100)}%`}
          />
        )}
        {wmResult && (
          <ModuleCard
            result={wmResult}
            accentColor="bg-indigo-400"
            label={t('module.workingMemory')}
            metric="Maximum Span Achieved"
            metricValue={`${wmResult.maxSpan} items`}
          />
        )}
        {slResult && (
          <ModuleCard
            result={slResult}
            accentColor="bg-amber-400"
            label={t('module.spatialLogic')}
            metric="Matrix Completion Accuracy"
            metricValue={`${Math.round((slResult.correctCount / Math.max(slResult.questionsAnswered, 1)) * 100)}%`}
          />
        )}
      </div>

      {/* Response Time Chart */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
          Response Time Curve
        </h3>
        <ResponseTimeLine answers={answers} />
        <div className="flex items-center gap-4 mt-3 justify-center">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] text-neutral-500">Correct</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="text-[10px] text-neutral-500">Incorrect</span>
          </div>
        </div>
      </div>

      {/* Disclaimer & Retake */}
      <div className="text-center">
        <p className="text-xs text-neutral-600 max-w-md mx-auto mb-8">
          {t('results.disclaimer')}
        </p>
        <button
          id="retake-btn"
          onClick={onRetake}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-300 text-sm font-medium transition-all duration-300 hover:bg-neutral-700 hover:border-neutral-600 cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 7A5 5 0 1 1 4 11" className="stroke-neutral-400" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M2 11V7H6" className="stroke-neutral-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t('results.button.retake')}
        </button>
      </div>
    </div>
  );
};

export default ResultsDashboard;
