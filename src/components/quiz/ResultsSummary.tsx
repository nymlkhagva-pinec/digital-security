'use client';

import { CheckCircle, XCircle, ArrowLeft, RotateCcw, Trophy, Target, BookOpen, Award, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';

interface ResultsSummaryProps {
  sectionId: string;
  sectionTitle: string;
  score: number;
  total: number;
  percentage: number;
  answers: (number | number[] | boolean | null)[];
  questions: any[];
  onRetryMissed: () => void;
  onRetryAll: () => void;
  onBackToList: () => void;
  missedOnly: boolean;
  sectionBreakdown?: Record<string, { correct: number; total: number }>;
}

export function ResultsSummary({
  sectionId,
  sectionTitle,
  score,
  total,
  percentage,
  answers,
  questions,
  onRetryMissed,
  onRetryAll,
  onBackToList,
  missedOnly,
  sectionBreakdown,
}: ResultsSummaryProps) {
  const passed = percentage >= 70;
  const isFinal = sectionId === 'final';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Result Card */}
      <Card variant="elevated" padding="lg" className="text-center">
        <div className="flex flex-col items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center ${
            passed ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
          }`}>
            {passed ? (
              <CheckCircle className="w-9 h-9 sm:w-12 sm:h-12 text-green-600 dark:text-green-400" aria-hidden="true" />
            ) : (
              <XCircle className="w-9 h-9 sm:w-12 sm:h-12 text-red-600 dark:text-red-400" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
              {sectionTitle}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {isFinal ? 'Хальгас шалгуур' : 'Сэдэвийн шалгуур'} дууслаа
            </p>
          </div>
        </div>

        <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto mb-4 sm:mb-6">
          <svg className="w-36 h-36 sm:w-48 sm:h-48 transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-gray-200 dark:text-gray-700" />
            <circle
              cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10"
              strokeDasharray={283}
              strokeDashoffset={283 - (283 * percentage) / 100}
              strokeLinecap="round"
              className={`transition-all duration-1000 ${passed ? 'text-success' : 'text-error'}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
              {percentage}%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {score} / {total} зөв
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Badge variant={passed ? 'success' : 'error'} size="lg">
            {passed ? (isFinal && percentage >= 80 ? '🏆 Чухал амжилт!' : 'Сайн байна') : 'Дахин давт'}
          </Badge>
          {isFinal && percentage >= 80 && (
            <Badge variant="warning" size="lg">
              <Trophy className="w-4 h-4 mr-1" aria-hidden="true" />
              Халгас алдарт
            </Badge>
          )}
        </div>
      </Card>

      {/* Section Breakdown for Final Quiz */}
      {sectionBreakdown && Object.keys(sectionBreakdown).length > 0 && (
        <Card variant="outlined" padding="lg">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" aria-hidden="true" />
            Сэдэвийн үр дүн
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {Object.entries(sectionBreakdown).map(([sectionId, data]) => {
              const percent = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
              const sectionNum = sectionId.replace('section', '');
              return (
                <div key={sectionId} className="text-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {sectionNum}. сэдэв
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {data.correct}/{data.total}
                  </p>
                  <ProgressBar value={percent} size="sm" showLabel={false} color={percent >= 70 ? 'success' : 'error'} className="mt-1" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{percent}%</p>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {missedOnly && (
          <Button variant="secondary" onClick={onRetryAll} className="flex-1 sm:flex-none">
            <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
            Бүгдийг дахин эхлэх
          </Button>
        )}

        {!missedOnly && (
          <>
            {score < total && (
              <Button variant="primary" onClick={onRetryMissed} className="flex-1 sm:flex-none">
                <XCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                Алдаатай асуултууд л ({total - score})
              </Button>
            )}
            <Button variant="secondary" onClick={onRetryAll} className="flex-1 sm:flex-none">
              <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
              Бүгдийг дахин эхлэх
            </Button>
          </>
        )}

        <Button variant="ghost" onClick={onBackToList} className="flex-1 sm:flex-none">
          <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
          Шалгууруудын жагсаалт
        </Button>
      </div>

      {/* Detailed Review */}
      <Card variant="outlined" padding="lg">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
          Асуултын дэлгэрэнгүй
        </h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {questions.map((question, idx) => {
            const userAnswer = answers[idx];
            const isCorrect = checkAnswer(question, userAnswer);
            const isAnswered = userAnswer !== null && userAnswer !== undefined;

            return (
              <div
                key={question.id}
                className={`p-3 rounded-lg border ${
                  isCorrect
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : isAnswered
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                    : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    isCorrect
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : isAnswered
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {question.question}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <span>Слайд #{question.slideRef}</span>
                      {isAnswered && !isCorrect && (
                        <span className="text-red-500">• Буруу</span>
                      )}
                      {isCorrect && (
                        <span className="text-green-500">• Зөв</span>
                      )}
                      {!isAnswered && (
                        <span className="text-gray-400">• Хариулахгүй</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Study Suggestion */}
      <Card variant="outlined" padding="md" className="bg-primary/5 border-primary/20">
        <div className="flex items-center gap-3">
          <Zap className="w-6 h-6 text-primary flex-shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Санал болгох:</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Буруу хариулт өгсөн асуултуудын слайдуудыг <a href="/study" className="text-primary hover:underline font-medium">Сургалт</a> хэсгээс дахин уншина уу.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function checkAnswer(question: any, userAnswer: any): boolean {
  if (userAnswer === null || userAnswer === undefined) return false;

  // Use shuffled correct index map if available (for shuffled questions)
  const correctForDisplay = question.correctIndexMap ?? question.correct;

  if (question.type === 'true_false') {
    return userAnswer === correctForDisplay;
  }

  if (question.type === 'multi_select') {
    const correctArray = Array.isArray(correctForDisplay) ? correctForDisplay : [];
    const answerArray = Array.isArray(userAnswer) ? userAnswer : [];
    if (answerArray.length !== correctArray.length) return false;
    return answerArray.every((ans) => correctArray.includes(ans)) &&
           correctArray.every((c) => answerArray.includes(c));
  }

  return userAnswer === correctForDisplay;
}