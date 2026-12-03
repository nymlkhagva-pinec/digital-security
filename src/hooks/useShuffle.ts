// Fisher-Yates shuffle utilities for questions and options
'use client';

import type { Question, QuestionType, ShuffledQuestion } from '@/data/questions';

/**
 * Fisher-Yates shuffle algorithm - returns a new shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Shuffle question options for multiple_choice, scenario, multi_select types
 * Returns shuffled options and a map to find the new correct index
 */
export function shuffleOptions(
  options: string[],
  correct: number | number[] | boolean,
  type: QuestionType
): { shuffledOptions: string[]; correctIndexMap: number | number[] | boolean } {
  if (type === 'true_false' || !options || options.length <= 1) {
    return { shuffledOptions: options, correctIndexMap: correct };
  }

  // For non-true_false types, correct should be number | number[]
  const numericCorrect = correct as number | number[];

  const indices = options.map((_, i) => i);
  const shuffledIndices = shuffleArray(indices);
  const shuffledOptions = shuffledIndices.map((i) => options[i]);

  // Map original correct index(es) to new position(s)
  const correctArray = Array.isArray(numericCorrect) ? numericCorrect : [numericCorrect];
  const correctIndexMap = correctArray.map((origIndex) => shuffledIndices.indexOf(origIndex));

  return {
    shuffledOptions,
    correctIndexMap: correctArray.length === 1 ? correctIndexMap[0] : correctIndexMap,
  };
}

/**
 * Shuffle questions for a section and shuffle their options
 */
export function shuffleQuestions(questions: Question[]): ShuffledQuestion[] {
  const shuffledQuestions = shuffleArray(questions);

  return shuffledQuestions.map((q): ShuffledQuestion => {
    if (q.options && q.type !== 'true_false') {
      const { shuffledOptions, correctIndexMap } = shuffleOptions(q.options, q.correct, q.type);
      return {
        ...q,
        shuffledOptions,
        correctIndexMap,
      };
    }
    return {
      ...q,
      shuffledOptions: q.options,
      correctIndexMap: q.correct,
    };
  });
}

/**
 * Check if an answer is correct given the shuffled question
 */
export function isAnswerCorrect(
  question: ShuffledQuestion,
  answer: number | number[] | boolean | null
): boolean {
  if (answer === null) return false;

  const correct = question.correctIndexMap ?? question.correct;

  if (question.type === 'true_false') {
    return answer === correct;
  }

  if (question.type === 'multi_select') {
    const correctArray = Array.isArray(correct) ? correct : [correct];
    const answerArray = Array.isArray(answer) ? answer : [answer];
    if (correctArray.length !== answerArray.length) return false;
    return correctArray.every((c) => answerArray.includes(c)) &&
           answerArray.every((a) => correctArray.includes(a));
  }

  // multiple_choice, scenario
  return answer === correct;
}

/**
 * Get the correct answer text(s) for display
 */
export function getCorrectAnswerText(question: ShuffledQuestion): string[] {
  const options = question.shuffledOptions ?? question.options ?? [];
  const correct = question.correctIndexMap ?? question.correct;

  if (question.type === 'true_false') {
    return [typeof correct === 'boolean' ? (correct ? 'Үнэн' : 'Худал') : 'Худал'];
  }

  // For non-true_false types, correct should be number | number[]
  const numericCorrect = correct as number | number[];

  if (question.type === 'multi_select') {
    const correctArray = Array.isArray(numericCorrect) ? numericCorrect : [numericCorrect];
    return correctArray.map((i) => options[i]).filter(Boolean);
  }

  // multiple_choice, scenario
  const correctIndex = Array.isArray(numericCorrect) ? numericCorrect[0] : numericCorrect;
  return [options[correctIndex]].filter(Boolean);
}

/**
 * Hook for managing shuffled quiz questions
 */
export function useShuffledQuestions(questions: Question[]) {
  // This would be used with useMemo in a component
  return shuffleQuestions(questions);
}