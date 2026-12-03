// Badge definitions and logic
import { BADGE_DEFINITIONS } from './constants';
import type { GlossaryTerm } from './glossary';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: BadgeCriteria;
  earned?: boolean;
  earnedAt?: number;
}

export type BadgeCriteria =
  | { type: 'section_complete'; section: string }
  | { type: 'perfect_score'; section: string }
  | { type: 'question_correct'; questionId: string }
  | { type: 'final_score'; minScore: number }
  | { type: 'action'; action: string }
  | { type: 'all_slides_complete' }
  | { type: 'all_tools_used' }
  | { type: 'all_terms_viewed' };

export const BADGES: Badge[] = BADGE_DEFINITIONS.map((b) => ({
  id: b.id,
  name: b.name,
  description: b.description,
  icon: b.icon,
  criteria: b.criteria,
}));

export function checkBadgeCriteria(
  badge: Badge,
  storage: {
    sectionScores: Record<string, { best: number; last: number; attempts: number; missed: string[] }>;
    completedSlides: number[];
    badges: string[];
    checklist: Record<string, boolean>;
    lastQuiz: { section: string; score: number; timestamp: number } | null;
    toolsUsed?: Record<string, boolean>;
    termsViewed?: string[];
  }
): boolean {
  const { criteria } = badge;

  switch (criteria.type) {
    case 'section_complete':
      return !!storage.sectionScores[criteria.section]?.attempts;

    case 'perfect_score':
      return storage.sectionScores[criteria.section]?.best === 100;

    case 'question_correct':
      const sectionScores = storage.sectionScores;
      for (const section of Object.values(sectionScores)) {
        if (!section.missed.includes(criteria.questionId)) {
          return true;
        }
      }
      return false;

    case 'final_score':
      return storage.lastQuiz?.section === 'final' && storage.lastQuiz.score >= criteria.minScore;

    case 'action':
      // This is checked at the time of action (e.g., sharing daily tip)
      return storage.badges.includes(badge.id);

    case 'all_slides_complete':
      return storage.completedSlides.length >= 16;

    case 'all_tools_used':
      return storage.toolsUsed
        ? Object.values(storage.toolsUsed).every((v) => v)
        : false;

    case 'all_terms_viewed':
      return storage.termsViewed
        ? storage.termsViewed.length >= 12
        : false;

    default:
      return false;
  }
}

export function getEarnedBadges(storage: Parameters<typeof checkBadgeCriteria>[1]): Badge[] {
  return BADGES.filter((badge) => checkBadgeCriteria(badge, storage)).map((badge) => ({
    ...badge,
    earned: true,
  }));
}

export function getLockedBadges(storage: Parameters<typeof checkBadgeCriteria>[1]): Badge[] {
  return BADGES.filter((badge) => !checkBadgeCriteria(badge, storage)).map((badge) => ({
    ...badge,
    earned: false,
  }));
}