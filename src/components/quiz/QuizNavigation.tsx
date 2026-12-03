'use client';

import { ChevronLeft, ChevronRight, Check, Flag } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface QuizNavigationProps {
  currentIndex: number;
  totalQuestions: number;
  userAnswer: number | number[] | boolean | null;
  isSubmitted: boolean;
  showFeedback: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  missedOnly: boolean;
}

export function QuizNavigation({
  currentIndex,
  totalQuestions,
  userAnswer,
  isSubmitted,
  showFeedback,
  onPrevious,
  onNext,
  onSubmit,
  missedOnly,
}: QuizNavigationProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;
  const isAnswered = userAnswer !== null && userAnswer !== undefined;
  const canNavigate = !isSubmitted && !showFeedback;

  if (isSubmitted) {
    return null;
  }

  return (
    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
      {/* Previous Button */}
      <Button
        variant="ghost"
        size="md"
        onClick={onPrevious}
        disabled={isFirst || !canNavigate}
        aria-label="Өмнөх асуулт"
        className="flex items-center gap-2"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span>Өмнөх</span>
      </Button>

      {/* Question Indicator */}
      <div className="flex items-center gap-1" aria-label="Асуултын эрэмбэ">
        {Array.from({ length: totalQuestions }, (_, i) => (
          <button
            key={i}
            onClick={() => {
              if (canNavigate && i !== currentIndex) {
                // This would need a goToQuestion function from parent
              }
            }}
            disabled={!canNavigate}
            className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
              i === currentIndex
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            aria-label={`Асуулт ${i + 1}`}
            aria-current={i === currentIndex ? 'step' : undefined}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Next / Submit Button */}
      <div className="flex items-center gap-2">
        {!isLast && canNavigate && (
          <Button
            variant="secondary"
            size="md"
            onClick={onNext}
            disabled={!isAnswered}
            className="flex items-center gap-2"
            aria-label="Дараагийн асуулт"
          >
            <span>Дараагийн</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        )}

        {isLast && canNavigate && (
          <Button
            variant="primary"
            size="md"
            onClick={onSubmit}
            disabled={!isAnswered}
            className="flex items-center gap-2"
            aria-label="Викторин дуусгах"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Боловсруулах</span>
          </Button>
        )}

        {!canNavigate && (
          <Button variant="ghost" size="md" disabled className="flex items-center gap-2">
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>Хариулт автоматаар шалгагдлаа</span>
          </Button>
        )}
      </div>
    </div>
  );
}