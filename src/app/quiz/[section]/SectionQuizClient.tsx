'use client';

import { useEffect, useState, Suspense } from 'react';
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
import { ArrowLeft, RotateCcw, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const sectionInfo: Record<string, { title: string; totalQuestions: number; topics: string[] }> = {
  section1: { title: '1. Эхлэл', totalQuestions: 5, topics: ['Нууцлал', 'Хувийн мэдээлэл', 'Дижитал мөр'] },
  section2: { title: '2. Аюулын газар', totalQuestions: 8, topics: ['Фишинг', 'Вирус', 'Хяналт', 'Онлайн танихгүй хүмүүс'] },
  section3: { title: '3. Мэдээлэл ба мөнгө', totalQuestions: 4, topics: ['Мэдээлэл худалдаачид'] },
  section4: { title: '4. Таны хамгаалалт', totalQuestions: 8, topics: ['Хүчтэй нууц үг', '2FA', 'VPN'] },
  section5: { title: '5. Хэцүү нөхцөл', totalQuestions: 5, topics: ['Зураг/чат тарагдал', 'Хакердуулсан'] },
  section6: { title: '6. Эцсийн хэсэг', totalQuestions: 5, topics: ['5 гол дүрэм', 'Өнөөдөр хийх зүйл', 'Тусламж'] },
};

interface SectionQuizClientProps {
  sectionId: string;
}

function SectionQuizContent({ sectionId }: SectionQuizClientProps) {
  const info = sectionInfo[sectionId];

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
    percentage
  } = useQuiz();

  const { storage, updateSectionScore, isLoaded: storageLoaded } = useStorage();
  const { checkAndAwardBadges } = useBadges();
  const [questionsLoaded, setQuestionsLoaded] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showRetryMissed, setShowRetryMissed] = useState(false);

  useEffect(() => {
    const initQuiz = async () => {
      await loadQuestions(sectionId);
      setQuestionsLoaded(true);
    };
    initQuiz();
  }, [sectionId, loadQuestions]);

  if (!storageLoaded || !questionsLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!info) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card variant="outlined" padding="lg" className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-error mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Сэдэв олдсонгүй
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Таны сонгосон сэдэв олдсонгүй эсвэл буруу URL байна.
          </p>
          <Link href="/quiz">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Шалгууруудын жагсаалт
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const handleSubmit = async () => {
    const result = submitQuiz();
    if (result) {
      await updateSectionScore(sectionId, result.percentage, result.missedQuestionIds);
      await checkAndAwardBadges(['section_complete', 'perfect_score', 'question_correct']);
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
          sectionId={sectionId}
          sectionTitle={info.title}
          score={score}
          total={total}
          percentage={percentage}
          answers={answers}
          questions={questions}
          onRetryMissed={handleRetryMissed}
          onRetryAll={handleRetryAll}
          onBackToList={handleRetryAll}
          missedOnly={showRetryMissed}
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
      {/* Header with back link */}
      <div className="flex items-center justify-between">
        <Link href="/quiz" className="flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Шалгууруудын жагсаалт
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant="info" size="sm">
            {info.totalQuestions} асуулт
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
        sectionTitle={info.title}
        currentQuestion={currentIndex + 1}
        totalQuestions={questions.length}
        progress={progress}
        score={isSubmitted ? score : undefined}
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

      {/* Section Topics Reference */}
      <Card variant="outlined" padding="md" className="bg-gray-50 dark:bg-gray-800/50">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          Энд дурдсан сэдэвүүд:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {info.topics.map((topic) => (
            <span key={topic} className="px-2 py-1 text-xs bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-600">
              {topic}
            </span>
          ))}
        </div>
      </Card>

      {/* Privacy Notice */}
      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Асуултууд санамсаргүй эрэмбэлэгдэнэ. Үр дүн localStorage-д хадгалагдана.
      </p>
    </div>
  );
}

export function SectionQuizClient({ sectionId }: SectionQuizClientProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    }>
      <SectionQuizContent sectionId={sectionId} />
    </Suspense>
  );
}