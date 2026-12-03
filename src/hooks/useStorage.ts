// localStorage wrapper hook for persistent client-side state
'use client';

import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '@/data/constants';
import type { SectionScore } from '@/data/questions';

export interface StorageData {
  userName: string;
  sectionScores: Record<string, SectionScore>;
  completedSlides: number[];
  badges: string[];
  checklist: Record<string, boolean>;
  lastQuiz: { section: string; score: number; timestamp: number } | null;
  toolsUsed: Record<string, boolean>;
  termsViewed: string[];
  finalScore: { score: number; total: number; percentage: number; sectionBreakdown?: Record<string, { correct: number; total: number; percentage: number }>; timestamp: number } | null;
}

const DEFAULT_STORAGE: StorageData = {
  userName: '',
  sectionScores: {},
  completedSlides: [],
  badges: [],
  checklist: {},
  lastQuiz: null,
  toolsUsed: {},
  termsViewed: [],
  finalScore: null,
};

function readFromStorage(): StorageData {
  if (typeof window === 'undefined') return DEFAULT_STORAGE;

  try {
    const data: Partial<StorageData> = {};
    for (const [key, storageKey] of Object.entries(STORAGE_KEYS)) {
      const value = localStorage.getItem(storageKey);
      if (value) {
        // @ts-ignore - dynamic key assignment
        data[key] = JSON.parse(value);
      }
    }
    return { ...DEFAULT_STORAGE, ...data };
  } catch {
    return DEFAULT_STORAGE;
  }
}

function writeToStorage(key: keyof StorageData, value: unknown): void {
  if (typeof window === 'undefined') return;
  const storageKey = STORAGE_KEYS[key as keyof typeof STORAGE_KEYS];
  if (storageKey) {
    localStorage.setItem(storageKey, JSON.stringify(value));
  }
}

export function useStorage() {
  const [storage, setStorage] = useState<StorageData>(DEFAULT_STORAGE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const data = readFromStorage();
    setStorage(data);
    setIsLoaded(true);
  }, []);

  // Persist changes to localStorage
  const updateStorage = useCallback(<K extends keyof StorageData>(key: K, value: StorageData[K]) => {
    setStorage((prev) => {
      const next = { ...prev, [key]: value };
      writeToStorage(key, value);
      return next;
    });
  }, []);

  // Specific updaters for common operations
  const setUserName = useCallback((name: string) => {
    updateStorage('userName', name.trim());
  }, [updateStorage]);

  const updateSectionScore = useCallback((
    sectionId: string,
    score: number,
    missedQuestionIds: string[] = []
  ) => {
    setStorage((prev) => {
      const current = prev.sectionScores[sectionId] || { best: 0, last: 0, attempts: 0, missed: [] };
      const next: SectionScore = {
        best: Math.max(current.best, score),
        last: score,
        attempts: current.attempts + 1,
        missed: missedQuestionIds,
      };
      const updated = { ...prev.sectionScores, [sectionId]: next };
      writeToStorage('sectionScores', updated);
      return { ...prev, sectionScores: updated };
    });
  }, []);

  const addCompletedSlide = useCallback((slideId: number) => {
    setStorage((prev) => {
      if (prev.completedSlides.includes(slideId)) return prev;
      const updated = [...prev.completedSlides, slideId].sort((a, b) => a - b);
      writeToStorage('completedSlides', updated);
      return { ...prev, completedSlides: updated };
    });
  }, []);

  const addBadge = useCallback((badgeId: string) => {
    setStorage((prev) => {
      if (prev.badges.includes(badgeId)) return prev;
      const updated = [...prev.badges, badgeId];
      writeToStorage('badges', updated);
      return { ...prev, badges: updated };
    });
  }, []);

  const updateChecklist = useCallback((itemId: string, checked: boolean) => {
    setStorage((prev) => {
      const updated = { ...prev.checklist, [itemId]: checked };
      writeToStorage('checklist', updated);
      return { ...prev, checklist: updated };
    });
  }, []);

  const setLastQuiz = useCallback((section: string, score: number) => {
    const data = { section, score, timestamp: Date.now() };
    updateStorage('lastQuiz', data);
  }, [updateStorage]);

  const markToolUsed = useCallback((toolId: string) => {
    setStorage((prev) => {
      const updated = { ...prev.toolsUsed, [toolId]: true };
      writeToStorage('toolsUsed', updated);
      return { ...prev, toolsUsed: updated };
    });
  }, []);

  const markTermViewed = useCallback((termId: string) => {
    setStorage((prev) => {
      if (prev.termsViewed?.includes(termId)) return prev;
      const updated = [...(prev.termsViewed || []), termId];
      writeToStorage('termsViewed', updated);
      return { ...prev, termsViewed: updated };
    });
  }, []);

  const markSlideCompleted = useCallback((slideId: number) => {
    // Alias for addCompletedSlide for semantic clarity in study mode
    setStorage((prev) => {
      if (prev.completedSlides.includes(slideId)) return prev;
      const updated = [...prev.completedSlides, slideId].sort((a, b) => a - b);
      writeToStorage('completedSlides', updated);
      return { ...prev, completedSlides: updated };
    });
  }, []);

  const setChecklistItem = useCallback((itemId: string, checked: boolean) => {
    // Alias for updateChecklist for semantic clarity in tools page
    setStorage((prev) => {
      const updated = { ...prev.checklist, [itemId]: checked };
      writeToStorage('checklist', updated);
      return { ...prev, checklist: updated };
    });
  }, []);

  const setFinalScore = useCallback((
    percentage: number,
    score: number,
    total: number,
    sectionBreakdown?: Record<string, { correct: number; total: number; percentage: number }>
  ) => {
    const data = { percentage, score, total, sectionBreakdown, timestamp: Date.now() };
    updateStorage('finalScore', data);
  }, [updateStorage]);

  const clearStorage = useCallback(() => {
    if (typeof window === 'undefined') return;
    for (const storageKey of Object.values(STORAGE_KEYS)) {
      localStorage.removeItem(storageKey);
    }
    setStorage(DEFAULT_STORAGE);
  }, []);

  return {
    storage,
    isLoaded,
    setUserName,
    updateSectionScore,
    addCompletedSlide,
    markSlideCompleted,
    addBadge,
    updateChecklist,
    setChecklistItem,
    setLastQuiz,
    markToolUsed,
    markTermViewed,
    setFinalScore,
    clearStorage,
  };
}