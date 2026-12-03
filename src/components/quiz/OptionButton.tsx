'use client';

import { Check, Circle, CheckCircle, XCircle } from 'lucide-react';

interface OptionButtonProps {
  option: string;
  value: number | boolean;
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  isCorrect?: boolean;
  userAnswer?: number | boolean;
}

export function OptionButton({
  option,
  value,
  isSelected,
  onSelect,
  disabled,
  isCorrect,
  userAnswer,
}: OptionButtonProps) {
  const showResult = disabled && isCorrect !== undefined;
  const isUserAnswer = showResult && userAnswer === value;
  const isRightAnswer = showResult && isCorrect;

  const baseClasses = `
    w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  let variantClasses = '';
  if (showResult) {
    if (isRightAnswer) {
      variantClasses = 'bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-600';
    } else if (isUserAnswer) {
      variantClasses = 'bg-red-50 dark:bg-red-900/20 border-red-400 dark:border-red-600';
    } else {
      variantClasses = 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  } else if (isSelected) {
    variantClasses = 'bg-primary/10 border-primary dark:bg-primary/20';
  } else {
    variantClasses = 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:bg-primary/5';
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses}`}
      aria-pressed={isSelected}
      aria-disabled={disabled}
    >
      <div className="flex items-center gap-3">
        {/* Selection indicator */}
        <div className="flex-shrink-0 relative w-6 h-6">
          {showResult ? (
            isRightAnswer ? (
              <CheckCircle className="w-6 h-6 text-green-500" aria-hidden="true" />
            ) : isUserAnswer ? (
              <XCircle className="w-6 h-6 text-red-500" aria-hidden="true" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400" aria-hidden="true" />
            )
          ) : (
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              isSelected
                ? 'border-primary bg-primary'
                : 'border-gray-300 dark:border-gray-600'
            }`}>
              {isSelected && <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
            </div>
          )}
        </div>

        {/* Option text */}
        <span className="flex-1 text-gray-900 dark:text-gray-100 leading-relaxed">
          {option}
        </span>

        {/* Correct badge */}
        {showResult && isRightAnswer && !isUserAnswer && (
          <span className="px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 rounded-full">
            Зөв
          </span>
        )}
      </div>
    </button>
  );
}