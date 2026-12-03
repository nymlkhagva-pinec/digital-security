'use client';

import { Target, Trophy } from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface QuizHeaderProps {
  sectionTitle: string;
  currentQuestion: number;
  totalQuestions: number;
  progress: number;
  score?: number;
  showTarget?: boolean;
}

export function QuizHeader({
  sectionTitle,
  currentQuestion,
  totalQuestions,
  progress,
  score,
  showTarget,
}: QuizHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          {sectionTitle}
        </h2>
        {showTarget && (
          <div className="flex items-center gap-2 text-sm text-primary">
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>Хальгас викторин</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">
          Асуулт {currentQuestion} / {totalQuestions}
        </span>
        {score !== undefined && (
          <span className="font-bold text-gray-900 dark:text-gray-100">
            Оноо: {score}
          </span>
        )}
      </div>

      <ProgressBar value={progress} size="md" showLabel={false} />

      {showTarget && (
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
          <span>≥80% аввал "Халгас алдарт" знаг</span>
        </div>
      )}
    </div>
  );
}