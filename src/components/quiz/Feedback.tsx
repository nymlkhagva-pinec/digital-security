'use client';

import { CheckCircle, XCircle, BookOpen, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FeedbackProps {
  isCorrect: boolean;
  explanation: string;
  slideRef: number;
  correctAnswer: number | number[] | boolean;
  options?: string[];
  userAnswer: number | number[] | boolean | null;
  type: 'multiple_choice' | 'true_false' | 'scenario' | 'multi_select';
}

export function Feedback({
  isCorrect,
  explanation,
  slideRef,
  correctAnswer,
  options,
  userAnswer,
  type,
}: FeedbackProps) {
  const getCorrectAnswerText = () => {
    if (type === 'true_false') {
      return correctAnswer === true ? 'Үнэн' : 'Худал';
    }
    if (type === 'multi_select' && Array.isArray(correctAnswer) && options) {
      return correctAnswer.map(idx => options[idx]).join(', ');
    }
    if (options && typeof correctAnswer === 'number') {
      return options[correctAnswer];
    }
    return String(correctAnswer);
  };

  return (
    <div
      className={`p-4 rounded-xl border-l-4 animate-scale-in ${
        isCorrect
          ? 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-800 dark:text-green-200'
          : 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-200'
      }`}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
        }">
          {isCorrect ? (
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              {isCorrect ? 'Зөв хариулт! 🎉' : 'Буруу хариулт'}
            </span>
            <span className="px-2 py-0.5 text-xs font-medium rounded-full ${
              isCorrect
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
            }">
              {isCorrect ? 'Амжилттай' : 'Дахин оролдоно уу'}
            </span>
          </div>

          <p className="text-sm leading-relaxed">{explanation}</p>

          <div className="flex items-center gap-2 text-xs">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Слайд <strong>#{slideRef}</strong>-ыг дахин уншаарай
            </span>
          </div>

          {!isCorrect && (
            <div className="p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span className="font-medium">Зөв хариулт:</span>
              </div>
              <p className="font-mono text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {getCorrectAnswerText()}
              </p>
            </div>
          )}

          {isCorrect && (
            <p className="text-xs flex items-center gap-1">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              Дараагийн асуулт руу шилжинэ...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}