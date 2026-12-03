'use client';

import { BookOpen, CheckCircle, Circle } from 'lucide-react';

interface SlideProgressProps {
  completed: number;
  total: number;
}

export function SlideProgress({ completed, total }: SlideProgressProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex items-center gap-4 w-full sm:w-auto">
      <div className="relative w-20 h-20 flex-shrink-0">
        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-200 dark:text-gray-700" />
          <circle
            cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8"
            strokeDasharray={283}
            strokeDashoffset={283 - (283 * percent) / 100}
            strokeLinecap="round"
            className="text-primary transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{percent}%</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">боловсруулсан</span>
        </div>
      </div>
      <div className="text-center sm:text-left">
        <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
          {completed} / {total}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">Слайд дуусгасан</p>
        <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}