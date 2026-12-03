'use client';

import { Check, Square, CheckSquare, XSquare, Circle, XCircle } from 'lucide-react';

interface MultiSelectOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  onToggle: (checked: boolean) => void;
  disabled?: boolean;
  isCorrect?: boolean;
  userAnswer?: boolean;
}

export function MultiSelectOption({
  option,
  index,
  isSelected,
  onToggle,
  disabled,
  isCorrect,
  userAnswer,
}: MultiSelectOptionProps) {
  const showResult = disabled && isCorrect !== undefined;
  const isUserAnswer = showResult && userAnswer === true;
  const isRightAnswer = showResult && isCorrect;

  const baseClasses = `
    w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base
    focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2
    ${disabled ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
  `;

  let variantClasses = '';
  if (showResult) {
    if (isRightAnswer) {
      variantClasses = 'bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-600';
    } else if (isUserAnswer && !isRightAnswer) {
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
    <label className={`${baseClasses} ${variantClasses} flex items-start gap-3`}>
      {/* Checkbox indicator */}
      <div className="flex-shrink-0 relative w-5 h-5 mt-0.5">
        {showResult ? (
          isRightAnswer ? (
            <CheckSquare className="w-5 h-5 text-green-500" aria-hidden="true" />
          ) : isUserAnswer ? (
            <XSquare className="w-5 h-5 text-red-500" aria-hidden="true" />
          ) : (
            <Square className="w-5 h-5 text-gray-400" aria-hidden="true" />
          )
        ) : (
          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
            isSelected
              ? 'border-primary bg-primary'
              : 'border-gray-300 dark:border-gray-600'
          }`}>
            {isSelected && <Check className="w-3 h-3 text-white" aria-hidden="true" />}
          </div>
        )}
      </div>

      {/* Option text */}
      <span className="flex-1 text-gray-900 dark:text-gray-100 leading-relaxed">
        {option}
      </span>

      {/* Correct badge */}
      {showResult && isRightAnswer && !isUserAnswer && (
        <span className="px-2 py-0.5 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 rounded-full flex-shrink-0">
          Зөв
        </span>
      )}
      {showResult && isUserAnswer && !isRightAnswer && (
        <span className="px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/30 rounded-full flex-shrink-0">
          Буруу
        </span>
      )}

      <input
        type="checkbox"
        checked={isSelected}
        onChange={(e) => onToggle(e.target.checked)}
        disabled={disabled}
        className="sr-only"
        aria-label={`Сонгох: ${option}`}
      />
    </label>
  );
}