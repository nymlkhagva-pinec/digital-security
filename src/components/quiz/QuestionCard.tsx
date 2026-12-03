'use client';

import { useMemo } from 'react';
import { OptionButton } from './OptionButton';
import { MultiSelectOption } from './MultiSelectOption';
import { Feedback } from './Feedback';
import { Card, CardContent } from '@/components/ui/Card';
import type { ShuffledQuestion } from '@/data/questions';

interface QuestionCardProps {
  question: ShuffledQuestion;
  userAnswer: number | number[] | boolean | null;
  onAnswerChange: (answer: number | number[] | boolean) => void;
  showFeedback: boolean;
  isSubmitted: boolean;
  questionNumber: number;
}

export function QuestionCard({
  question,
  userAnswer,
  onAnswerChange,
  showFeedback,
  isSubmitted,
  questionNumber,
}: QuestionCardProps) {
  const isAnswered = userAnswer !== null && userAnswer !== undefined;
  const isMultiSelect = question.type === 'multi_select';

  // Use shuffled options if available, otherwise fall back to original
  const displayOptions = question.shuffledOptions ?? question.options ?? [];

  // Get the correct answer for display (uses correctIndexMap for shuffled)
  const correctForDisplay = question.correctIndexMap ?? question.correct;

  const isCorrect = useMemo(() => {
    if (!isSubmitted || userAnswer === null || userAnswer === undefined) return null;

    const correct = correctForDisplay;

    if (question.type === 'true_false') {
      return userAnswer === correct;
    }

    if (isMultiSelect) {
      const correctArray = Array.isArray(correct) ? correct : [];
      const answerArray = Array.isArray(userAnswer) ? userAnswer : [];
      if (answerArray.length !== correctArray.length) return false;
      return answerArray.every((ans) => correctArray.includes(ans)) &&
             correctArray.every((c) => answerArray.includes(c));
    }

    return userAnswer === correct;
  }, [isSubmitted, userAnswer, correctForDisplay, question.type, isMultiSelect]);

  return (
    <Card variant="elevated" padding="lg" className="animate-fade-in">
      <CardContent className="space-y-4 sm:space-y-6">
        {/* Question Header */}
        <div className="flex items-start gap-2.5 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary text-sm sm:text-base font-bold">
            {questionNumber}
          </div>
          <div className="flex-1">
            <p className="text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100 leading-relaxed">
              {question.question}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Слайд #{question.slideRef}
              {isMultiSelect && ' — Олон хариулт сонгох'}
            </p>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-2.5 sm:space-y-3" role={isMultiSelect ? 'group' : 'radiogroup'} aria-label="Хариултын сонголтууд">
          {question.type === 'true_false' && (
            <>
              <OptionButton
                option="Үнэн"
                value={true}
                isSelected={userAnswer === true}
                onSelect={() => onAnswerChange(true)}
                disabled={isSubmitted}
                isCorrect={isSubmitted ? correctForDisplay === true : undefined}
                userAnswer={isSubmitted && typeof userAnswer === 'boolean' ? userAnswer : undefined}
              />
              <OptionButton
                option="Худал"
                value={false}
                isSelected={userAnswer === false}
                onSelect={() => onAnswerChange(false)}
                disabled={isSubmitted}
                isCorrect={isSubmitted ? correctForDisplay === false : undefined}
                userAnswer={isSubmitted && typeof userAnswer === 'boolean' ? userAnswer : undefined}
              />
            </>
          )}

          {question.type === 'multi_select' && displayOptions.length > 0 && (
            displayOptions.map((option, idx) => {
              const correctArray = Array.isArray(correctForDisplay) ? correctForDisplay : [];
              const isOptionCorrect = correctArray.includes(idx);
              const isSelected = Array.isArray(userAnswer) && userAnswer.includes(idx);

              return (
                <MultiSelectOption
                  key={idx}
                  option={option}
                  index={idx}
                  isSelected={isSelected}
                  onToggle={(checked) => {
                    const current = (Array.isArray(userAnswer) ? userAnswer : []) as number[];
                    const next = checked
                      ? [...current, idx]
                      : current.filter(i => i !== idx);
                    onAnswerChange(next);
                  }}
                  disabled={isSubmitted}
                  isCorrect={isSubmitted ? isOptionCorrect : undefined}
                  userAnswer={isSubmitted && Array.isArray(userAnswer) ? isSelected : undefined}
                />
              );
            })
          )}

          {question.type !== 'true_false' && question.type !== 'multi_select' && displayOptions.length > 0 && (
            displayOptions.map((option, idx) => (
              <OptionButton
                key={idx}
                option={option}
                value={idx}
                isSelected={userAnswer === idx}
                onSelect={() => onAnswerChange(idx)}
                disabled={isSubmitted}
                isCorrect={isSubmitted ? correctForDisplay === idx : undefined}
                userAnswer={isSubmitted && typeof userAnswer === 'number' ? userAnswer : undefined}
              />
            ))
          )}
        </div>

        {/* Feedback */}
        {showFeedback && isSubmitted && (
          <Feedback
            isCorrect={isCorrect === true}
            explanation={question.explanation}
            slideRef={question.slideRef}
            correctAnswer={correctForDisplay}
            options={displayOptions}
            userAnswer={userAnswer}
            type={question.type}
          />
        )}

        {/* Answered but not submitted hint */}
        {isAnswered && !isSubmitted && !showFeedback && (
          <p className="text-center text-xs sm:text-sm text-primary bg-primary/5 rounded-lg p-2.5 sm:p-3">
            👍 Хариулт сонгогдлоо. Дараагийн асуулт руу явах эсвэл "Боловсруулах" товчийг дарна уу.
          </p>
        )}

        {!isAnswered && !isSubmitted && (
          <p className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 py-2 sm:py-3">
            {isMultiSelect ? 'Нэг эсвэл хэд хэдэн хариулт сонгоно уу' : 'Хариултыг сонгоно уу'}
          </p>
        )}
      </CardContent>
    </Card>
  );
}