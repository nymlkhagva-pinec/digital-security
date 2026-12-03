// TypeScript types for questions and quiz data
export type { QuestionType } from './constants';
import type { QuestionType } from './constants';

export interface ShuffledQuestion extends Question {
  shuffledOptions?: string[];
  correctIndexMap?: number | number[] | boolean;
}

export interface Question {
  id: string;
  section: string;
  type: QuestionType;
  question: string;
  options?: string[];
  correct: number | number[] | boolean;
  explanation: string;
  slideRef: number;
}

export interface Section {
  id: string;
  title: string;
  slides: number[];
  topics: string[];
}

export interface QuizMeta {
  title: string;
  description: string;
  language: string;
  version: string;
  totalQuestions: number;
}

export interface QuestionsData {
  meta: QuizMeta;
  sections: Section[];
  questions: Question[];
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  answers: (number | number[] | boolean | null)[];
  isSubmitted: boolean;
  showFeedback: boolean;
  missedOnly: boolean;
  sectionId: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  correctIndices: number[];
  incorrectIndices: number[];
  missedQuestionIds: string[];
  sectionBreakdown?: Record<string, { correct: number; total: number; percentage: number }>;
}

export interface SectionScore {
  best: number;
  last: number;
  attempts: number;
  missed: string[];
}