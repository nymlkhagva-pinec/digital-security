// Quiz state management hook - loads questions and manages quiz state
'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Question, QuizResult, ShuffledQuestion } from '@/data/questions';
import { shuffleQuestions, isAnswerCorrect, getCorrectAnswerText } from './useShuffle';

interface UseQuizReturn {
  // State
  questions: ShuffledQuestion[];
  currentIndex: number;
  currentQuestion: ShuffledQuestion | null;
  answers: (number | number[] | boolean | null)[];
  isSubmitted: boolean;
  showFeedback: boolean;
  missedOnly: boolean;
  isLastQuestion: boolean;
  progress: number;
  score: number;
  total: number;
  percentage: number;
  missedQuestionIds: string[];
  sectionBreakdown: Record<string, { correct: number; total: number; percentage: number }> | undefined;
  currentFeedback: {
    isCorrect: boolean;
    explanation: string;
    slideRef: number;
    correctAnswers: string[];
    userAnswer: number | number[] | boolean | null;
  } | null;

  // Actions
  loadQuestions: (sectionId: string, missedIds?: string[]) => Promise<void>;
  submitAnswer: (answer: number | number[] | boolean) => void;
  goToNext: () => void;
  goToPrevious: () => void;
  submitQuiz: () => QuizResult | void;
  retryMissed: () => void;
  resetQuiz: () => void;
  setAnswer: (index: number, answer: number | number[] | boolean) => void;
  setShowFeedback: (show: boolean) => void;
  setCurrentIndex: (index: number) => void;
}

let questionsCache: Record<string, Question[]> = {};

async function loadQuestionsData(sectionId: string): Promise<Question[]> {
  if (questionsCache[sectionId]) {
    return questionsCache[sectionId];
  }

  try {
    const response = await fetch('/data/questions.json');
    if (!response.ok) throw new Error('Failed to load questions');
    const data = await response.json();

    let questions: Question[];
    if (sectionId === 'final') {
      // For final quiz, get 15 random questions from all sections
      const allQuestions = data.questions;
      const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
      questions = shuffled.slice(0, 15);
    } else {
      // For section quiz, filter questions by section property
      questions = data.questions.filter((q: any) => q.section === sectionId);
    }

    questionsCache[sectionId] = questions;
    return questions;
  } catch (error) {
    console.error('Error loading questions:', error);
    return [];
  }
}

export function useQuiz(): UseQuizReturn {
  const [questions, setQuestions] = useState<ShuffledQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | number[] | boolean | null)[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [missedOnly, setMissedOnly] = useState(false);
  const [missedQuestionIds, setMissedQuestionIds] = useState<string[]>([]);
  const [sectionId, setSectionId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const currentQuestion = questions[currentIndex] || null;
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  // Load questions for a section
  const loadQuestions = useCallback(async (newSectionId: string, missedIds?: string[]) => {
    setLoading(true);
    try {
      let loadedQuestions = await loadQuestionsData(newSectionId);

      if (missedIds && missedIds.length > 0) {
        loadedQuestions = loadedQuestions.filter(q => missedIds.includes(q.id));
      }

      const shuffled = shuffleQuestions(loadedQuestions);
      setQuestions(shuffled);
      setSectionId(newSectionId);
      setCurrentIndex(0);
      setAnswers(Array(shuffled.length).fill(null));
      setIsSubmitted(false);
      setShowFeedback(false);
      setMissedOnly(!!missedIds && missedIds.length > 0);
      setMissedQuestionIds([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Submit answer for current question
  const submitAnswer = useCallback((answer: number | number[] | boolean) => {
    if (isSubmitted || !currentQuestion) return;

    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = answer;
      return next;
    });
    setShowFeedback(true);
  }, [currentIndex, currentQuestion, isSubmitted]);

  // Set answer without showing feedback (for navigation)
  const setAnswer = useCallback((index: number, answer: number | number[] | boolean) => {
    if (isSubmitted) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = answer;
      return next;
    });
  }, [isSubmitted]);

  // Navigate to next question
  const goToNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setShowFeedback(false);
    }
  }, [currentIndex, questions.length]);

  // Navigate to previous question
  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setShowFeedback(false);
    }
  }, [currentIndex]);

  // Submit entire quiz
  const submitQuiz = useCallback(() => {
    if (isSubmitted) return;

    let correctCount = 0;
    const correctIndices: number[] = [];
    const incorrectIndices: number[] = [];
    const missed: string[] = [];

    questions.forEach((q, i) => {
      const answer = answers[i];
      const correct = isAnswerCorrect(q, answer);
      if (correct) {
        correctCount++;
        correctIndices.push(i);
      } else {
        incorrectIndices.push(i);
        missed.push(q.id);
      }
    });

    const percentage = questions.length > 0
      ? Math.round((correctCount / questions.length) * 100)
      : 0;

    const result: QuizResult = {
      score: correctCount,
      total: questions.length,
      percentage,
      correctIndices,
      incorrectIndices,
      missedQuestionIds: missed,
    };

    setMissedQuestionIds(missed);
    setIsSubmitted(true);
    setShowFeedback(false);

    return result;
  }, [questions, answers, isSubmitted]);

  // Retry missed questions only
  const retryMissed = useCallback(() => {
    if (missedQuestionIds.length === 0) return;
    loadQuestions(sectionId, missedQuestionIds);
  }, [missedQuestionIds, sectionId, loadQuestions]);

  // Reset quiz state
  const resetQuiz = useCallback(() => {
    setCurrentIndex(0);
    setAnswers(Array(questions.length).fill(null));
    setIsSubmitted(false);
    setShowFeedback(false);
    setMissedOnly(false);
    setMissedQuestionIds([]);
  }, [questions.length]);

  // Calculate score breakdown by section (for final quiz)
  const sectionBreakdown = useMemo(() => {
    if (sectionId !== 'final') return undefined;

    const breakdown: Record<string, { correct: number; total: number; percentage: number }> = {};

    questions.forEach((q, i) => {
      const answer = answers[i];
      const correct = isAnswerCorrect(q, answer);

      if (!breakdown[q.section]) {
        breakdown[q.section] = { correct: 0, total: 0, percentage: 0 };
      }
      breakdown[q.section].total++;
      if (correct) breakdown[q.section].correct++;
    });

    Object.keys(breakdown).forEach((section) => {
      const { correct, total } = breakdown[section];
      breakdown[section].percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    });

    return breakdown;
  }, [questions, answers, sectionId]);

  // Get feedback for current question
  const currentFeedback = useMemo(() => {
    if (!currentQuestion || !showFeedback) return null;
    const answer = answers[currentIndex];
    const correct = isAnswerCorrect(currentQuestion, answer);
    const correctTexts = getCorrectAnswerText(currentQuestion);

    return {
      isCorrect: correct,
      explanation: currentQuestion.explanation,
      slideRef: currentQuestion.slideRef,
      correctAnswers: correctTexts,
      userAnswer: answer,
    };
  }, [currentQuestion, showFeedback, answers, currentIndex]);

  // Calculate score
  const score = useMemo(() => {
    if (!isSubmitted) return 0;
    return questions.reduce((count, q, i) => {
      return count + (isAnswerCorrect(q, answers[i]) ? 1 : 0);
    }, 0);
  }, [questions, answers, isSubmitted]);

  const total = questions.length;
  const percentage = useMemo(() => {
    if (!isSubmitted || total === 0) return 0;
    return Math.round((score / total) * 100);
  }, [score, total, isSubmitted]);

  return {
    // State
    questions,
    currentIndex,
    currentQuestion,
    answers,
    isSubmitted,
    showFeedback,
    missedOnly,
    isLastQuestion,
    progress,
    score,
    total,
    percentage,
    missedQuestionIds,
    sectionBreakdown,
    currentFeedback,

    // Actions
    loadQuestions,
    submitAnswer,
    goToNext,
    goToPrevious,
    submitQuiz,
    retryMissed,
    resetQuiz,
    setAnswer,
    setShowFeedback,
    setCurrentIndex,
  };
}