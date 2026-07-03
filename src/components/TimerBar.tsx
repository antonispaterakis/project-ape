import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface TimerBarProps {
  elapsed: number;
  total: number;
  isWarning: boolean;
}

const TimerBar: React.FC<TimerBarProps> = ({ elapsed, total }) => {
  const { t } = useLanguage();
  const progress = total > 0 ? Math.min(elapsed / total, 1) : 0;
  const remaining = Math.max(total - elapsed, 0);
  const remainingSeconds = Math.ceil(remaining / 1000);

  const getBarColor = (): string => {
    if (progress > 0.9) return 'bg-rose-500';
    if (progress > 0.75) return 'bg-amber-500';
    return 'bg-indigo-500';
  };

  const getTextColor = (): string => {
    if (progress > 0.9) return 'text-rose-400';
    if (progress > 0.75) return 'text-amber-400';
    return 'text-neutral-500';
  };

  return (
    <div id="timer-bar" className="fixed top-0 left-0 right-0 z-50">
      {/* Progress Track */}
      <div className="h-1 bg-neutral-900 w-full">
        <div
          className={`h-full ${getBarColor()} transition-all duration-300 ease-linear`}
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Time Remaining */}
      <div className="flex justify-end px-4 py-1">
        <span className={`text-xs font-mono ${getTextColor()} transition-colors duration-300`}>
          {remainingSeconds > 0 ? `${remainingSeconds}s` : t('time.up')}
        </span>
      </div>
    </div>
  );
};

export default TimerBar;
