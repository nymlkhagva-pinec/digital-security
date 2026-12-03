'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useQuiz } from '@/hooks/useQuiz';
import { useStorage } from '@/hooks/useStorage';
import { useBadges } from '@/hooks/useBadges';
import { QuizHeader } from '@/components/quiz/QuizHeader';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { QuizNavigation } from '@/components/quiz/QuizNavigation';
import { ResultsSummary } from '@/components/quiz/ResultsSummary';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, RotateCcw, CheckCircle, AlertCircle, Target, Trophy } from 'lucide-react';

const FINAL_QUESTION_COUNT = 15;
const SECTION_COUNT = 6;

export default function FinalQuizPage() {
  const {
    loadQuestions,
    questions,
    currentIndex,
    answers,
    isSubmitted,
    showFeedback,
    missedOnly,
    goToNext,
    goToPrevious,
    submitQuiz,
    retryMissed,
    resetQuiz,
    setAnswer,
    score,
    total,
    percentage,
    sectionBreakdown
  } = useQuiz();

  const { storage, setFinalScore, isLoaded: storageLoaded } = useStorage();
  const { checkAndAwardBadges } = useBadges();
  const [questionsLoaded, setQuestionsLoaded] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showRetryMissed, setShowRetryMissed] = useState(false);

  useEffect(() => {
    const initQuiz = async () => {
      await loadQuestions('final');
      setQuestionsLoaded(true);
    };
    initQuiz();
  }, [loadQuestions]);

  if (!storageLoaded || !questionsLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const handleSubmit = async () => {
    const result = submitQuiz();
    if (result) {
      await setFinalScore(result.percentage, result.score, result.total, result.sectionBreakdown);
      await checkAndAwardBadges(['final_score', 'all_slides_complete']);
    }
    setShowResults(true);
  };

  const handleRetryMissed = () => {
    retryMissed();
    setShowRetryMissed(true);
    setShowResults(false);
  };

  const handleRetryAll = () => {
    resetQuiz();
    setShowResults(false);
    setShowRetryMissed(false);
  };

  // Calculate progress for header
  const progress = ((currentIndex + 1) / questions.length) * 100;

  if (showResults) {
    return (
      <div className="space-y-4 sm:space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <Link href="/quiz" className="flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Шалгууруудын жагсаалт
          </Link>
        </div>

        <ResultsSummary
          sectionId="final"
          sectionTitle="Хольмог шалгуур"
          score={score}
          total={total}
          percentage={percentage}
          answers={answers}
          questions={questions}
          onRetryMissed={handleRetryMissed}
          onRetryAll={handleRetryAll}
          onBackToList={handleRetryAll}
          missedOnly={showRetryMissed}
          sectionBreakdown={sectionBreakdown}
        />

        {/* Earned Badges Notification */}
        {storage.badges.length > 0 && (
          <Card variant="outlined" padding="md" className="bg-success/5 border-success/20">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-success flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  Шинэ знаг авлаа!
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <Link href="/progress" className="text-primary hover:underline">
                    Манай эрдэмтэн хэсэгт ороод үзнэ үү.
                  </Link>
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/quiz" className="flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Шалгууруудын жагсаалт
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant="info" size="sm">
            {FINAL_QUESTION_COUNT} асуулт
          </Badge>
          {missedOnly && (
            <Badge variant="warning" size="sm">
              Алдаатай асуултууд ({questions.length})
            </Badge>
          )}
        </div>
      </div>

      {/* Quiz Header */}
      <QuizHeader
        sectionTitle="Хольмог шалгуур"
        currentQuestion={currentIndex + 1}
        totalQuestions={questions.length}
        progress={progress}
        score={isSubmitted ? score : undefined}
        showTarget={true}
      />

      {/* Question Card */}
      <QuestionCard
        question={questions[currentIndex]}
        userAnswer={answers[currentIndex]}
        onAnswerChange={(answer) => setAnswer(currentIndex, answer)}
        showFeedback={showFeedback}
        isSubmitted={isSubmitted}
        questionNumber={currentIndex + 1}
      />

      {/* Navigation */}
      <QuizNavigation
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        userAnswer={answers[currentIndex]}
        isSubmitted={isSubmitted}
        showFeedback={showFeedback}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onSubmit={handleSubmit}
        missedOnly={missedOnly}
      />

      {/* Info Card */}
      <Card variant="outlined" padding="md" className="bg-gray-50 dark:bg-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Target className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p className="font-medium text-gray-900 dark:text-gray-100">Хольмог шалгуур</p>
            <p>Бүх 6 сэдэвтээс {FINAL_QUESTION_COUNT} санамсаргүй асуулт. Сэдэв бүрт үр дүн гаргагдана.</p>
          </div>
        </div>
      </Card>

      {/* Privacy Notice */}
      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Асуултууд санамсаргүй эрэмбэлэгдэнэ. Үр дүн localStorage-д хадгалагдана.
      </p>
    </div>
  );
}