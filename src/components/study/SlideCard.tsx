'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, BookOpen, ChevronDown, ChevronUp, Circle, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface SlideContent {
  id: number;
  section: string;
  sectionTitle: string;
  emoji: string;
  title: string;
  content: string;
  keyPoints: string[];
  miniQuiz?: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  };
}

interface SlideCardProps {
  slide: SlideContent;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onMiniQuizAnswer: (correct: boolean) => void;
}

export function SlideCard({ slide, isCompleted, onToggleComplete, onMiniQuizAnswer }: SlideCardProps) {
  const [showMiniQuiz, setShowMiniQuiz] = useState(false);
  const [miniQuizAnswered, setMiniQuizAnswered] = useState(false);
  const [miniQuizCorrect, setMiniQuizCorrect] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleMiniQuizSelect = (optionIndex: number) => {
    if (!miniQuizAnswered) {
      setSelectedOption(optionIndex);
    }
  };

  const handleMiniQuizSubmit = () => {
    if (slide.miniQuiz && selectedOption !== null) {
      const correct = selectedOption === slide.miniQuiz.correct;
      setMiniQuizAnswered(true);
      setMiniQuizCorrect(correct);
      onMiniQuizAnswer(correct);
    }
  };

  return (
    <Card variant="outlined" padding="lg" className={`transition-all ${isCompleted ? 'border-success/30 bg-success/5' : ''}`}>
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl">
            {slide.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {slide.sectionTitle}
              </span>
              <Badge variant="info" size="sm">Слайд #{slide.id}</Badge>
              {isCompleted && (
                <Badge variant="success" size="sm">
                  <CheckCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                  Дуусгагдсан
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl">{slide.title}</CardTitle>
          </div>
          <button
            onClick={onToggleComplete}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-success text-white border-success'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-500 border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary'
            }`}
            aria-label={isCompleted ? 'Дуусгагдсанг арilgan' : 'Дуусгагдсан гэж тэмдэглэх'}
            aria-pressed={isCompleted}
          >
            {isCompleted ? (
              <CheckCircle className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Circle className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Main Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{slide.content}</p>
        </div>

        {/* Key Points */}
        {slide.keyPoints.length > 0 && (
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" aria-hidden="true" />
              Гол сэдэвүүд
            </h4>
            <ul className="space-y-2">
              {slide.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Mini Quiz */}
        {slide.miniQuiz && ((miniQuiz) => (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
              Мөх шалгалт
            </h4>

            {!showMiniQuiz ? (
              <Button variant="secondary" onClick={() => setShowMiniQuiz(true)} className="w-full">
                Мөх асуултаа үзэх
                <ChevronDown className="w-4 h-4 ml-2" aria-hidden="true" />
              </Button>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {miniQuiz.question}
                </p>

                <div className="space-y-2" role="radiogroup" aria-label="Мөх асуултын хариулт">
                  {miniQuiz.options.map((option, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleMiniQuizSelect(idx)}
                      disabled={miniQuizAnswered}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        miniQuizAnswered
                          ? idx === miniQuiz.correct
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-400'
                            : idx === selectedOption
                            ? 'bg-red-50 dark:bg-red-900/20 border-red-400'
                            : 'bg-gray-50 dark:bg-gray-800 border-gray-200'
                          : selectedOption === idx
                          ? 'bg-primary/10 border-primary'
                          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50'
                      }`}
                      role="radio"
                      aria-checked={selectedOption === idx}
                      aria-disabled={miniQuizAnswered}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          miniQuizAnswered
                            ? idx === miniQuiz.correct
                              ? 'border-green-500 bg-green-500'
                              : idx === selectedOption
                              ? 'border-red-500 bg-red-500'
                              : 'border-gray-300'
                            : selectedOption === idx
                            ? 'border-primary bg-primary'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}>
                          {miniQuizAnswered && idx === miniQuiz.correct && (
                            <CheckCircle className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                          )}
                          {miniQuizAnswered && idx === selectedOption && idx !== miniQuiz.correct && (
                            <XCircle className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                          )}
                          {selectedOption === idx && !miniQuizAnswered && (
                            <div className="w-3.5 h-3.5 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-gray-900 dark:text-gray-100">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {miniQuizAnswered && (
                  <div
                    className={`p-4 rounded-xl border-l-4 ${
                      miniQuizCorrect
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-800 dark:text-green-200'
                        : 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-200'
                    }`}
                    role="alert"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        miniQuizCorrect ? 'bg-green-100' : 'bg-red-100'
                      }">
                        {miniQuizCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-600" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {miniQuizCorrect ? 'Зөв! 🎉' : 'Буруу'}
                        </p>
                        <p className="text-sm mt-1">{miniQuiz.explanation}</p>
                      </div>
                    </div>
                  </div>
                )}

                {!miniQuizAnswered && selectedOption !== null && (
                  <Button variant="primary" onClick={handleMiniQuizSubmit} className="w-full">
                    Хариулт баталгаажуулах
                  </Button>
                )}

                {miniQuizAnswered && (
                  <Button variant="ghost" onClick={() => { setShowMiniQuiz(false); setMiniQuizAnswered(false); setSelectedOption(null); }} className="w-full">
                    <ChevronUp className="w-4 h-4 mr-2" aria-hidden="true" />
                    Асуултыг нуух
                  </Button>
                )}
              </div>
            )}
          </div>
        ))(slide.miniQuiz)}
      </CardContent>
    </Card>
  );
}