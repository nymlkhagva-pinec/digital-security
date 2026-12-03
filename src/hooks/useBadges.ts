// Badge checking and awarding hook
'use client';

import { useCallback, useMemo } from 'react';
import { useStorage } from './useStorage';
import { BADGES, checkBadgeCriteria, getEarnedBadges, getLockedBadges } from '@/data/badges';
import type { Badge } from '@/data/badges';

export function useBadges() {
  const { storage } = useStorage();

  const earnedBadges = useMemo(() => getEarnedBadges(storage), [storage]);
  const lockedBadges = useMemo(() => getLockedBadges(storage), [storage]);
  const allBadges = useMemo(() => [...earnedBadges, ...lockedBadges], [earnedBadges, lockedBadges]);

  const checkAndAwardBadges = useCallback((
    checkTypes: ('section_complete' | 'perfect_score' | 'question_correct' | 'final_score' | 'all_slides_complete' | 'all_tools_used' | 'all_terms_viewed')[]
  ) => {
    const newlyEarned: Badge[] = [];

    lockedBadges.forEach((badge) => {
      if (checkTypes.some((t) => badge.criteria.type === t) && checkBadgeCriteria(badge, storage)) {
        newlyEarned.push(badge);
      }
    });

    return newlyEarned;
  }, [lockedBadges, storage]);

  const awardBadge = useCallback((badgeId: string) => {
    // This would call the storage hook's addBadge
    // Implementation depends on how you connect the hooks
  }, []);

  const getBadgeById = useCallback((id: string) => {
    return allBadges.find((b) => b.id === id);
  }, [allBadges]);

  const isBadgeEarned = useCallback((id: string) => {
    return earnedBadges.some((b) => b.id === id);
  }, [earnedBadges]);

  const getProgress = useCallback(() => {
    return {
      earned: earnedBadges.length,
      total: allBadges.length,
      percentage: allBadges.length > 0 ? Math.round((earnedBadges.length / allBadges.length) * 100) : 0,
    };
  }, [earnedBadges, allBadges]);

  return {
    allBadges,
    earnedBadges,
    lockedBadges,
    checkAndAwardBadges,
    getBadgeById,
    isBadgeEarned,
    getProgress,
  };
}