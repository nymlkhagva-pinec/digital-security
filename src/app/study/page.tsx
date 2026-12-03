'use client';

import { useState } from 'react';
import { useStorage } from '@/hooks/useStorage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { SlideCard } from '@/components/study/SlideCard';
import { SectionAccordion } from '@/components/study/SectionAccordion';
import { SlideProgress } from '@/components/study/SlideProgress';
import { ChevronRight, CheckCircle, BookOpen, Sparkles, Eye, Lock } from 'lucide-react';

const sections = [
  {
    id: 'section1',
    title: '1. Эхлэл',
    emoji: '🛡️',
    slides: [1, 2, 3],
    description: 'Нууцлал, хувийн мэдээлэл, дижитал мөр'
  },
  {
    id: 'section2',
    title: '2. Аюулын газар',
    emoji: '⚠️',
    slides: [4, 5, 6, 7, 8],
    description: 'Фишинг, вирус, хяналт, онлайн танихгүй хүмүүс'
  },
  {
    id: 'section3',
    title: '3. Мэдээлэл ба мөнгө',
    emoji: '💰',
    slides: [9, 10],
    description: 'Мэдээлэл худалдаачид'
  },
  {
    id: 'section4',
    title: '4. Таны хамгаалалт',
    emoji: '🔐',
    slides: [11, 12, 13, 14],
    description: 'Хүчтэй нууц үг, 2FA, VPN'
  },
  {
    id: 'section5',
    title: '5. Хэцүү нөхцөл',
    emoji: '🆘',
    slides: [15],
    description: 'Зураг/чат тарагдал, хакердуулсан'
  },
  {
    id: 'section6',
    title: '6. Эцсийн хэсэг',
    emoji: '🎓',
    slides: [16],
    description: '5 гол дүрэм, өнөөдөр хийх зүйл, тусламж'
  },
];

export default function StudyPage() {
  const { storage, markSlideCompleted, isLoaded } = useStorage();
  const [expandedSection, setExpandedSection] = useState<string | null>('section1');
  const [viewMode, setViewMode] = useState<'all' | 'incomplete'>('all');

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const completedSlides = storage.completedSlides || [];
  const totalSlides = 16;
  const completedCount = completedSlides.length;
  const progressPercent = Math.round((completedCount / totalSlides) * 100);

  const getSectionProgress = (sectionSlides: number[]) => {
    const completed = sectionSlides.filter(s => completedSlides.includes(s)).length;
    const total = sectionSlides.length;
    return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
  };

  const filteredSections = sections.filter(section => {
    if (viewMode === 'incomplete') {
      const prog = getSectionProgress(section.slides);
      return prog.completed < prog.total;
    }
    return true;
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSection(prev => prev === sectionId ? null : sectionId);
  };

  return (
    <div className="space-y-5 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3">
            <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
            Сурах
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            16 слайд, 6 сэдэв. Слайд бүрт асуулттай. Уншсаны дараа мэдлэгээ шалгана.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewMode('all')}
            className="cursor-pointer"
            aria-pressed={viewMode === 'all'}
          >
            <Badge variant={viewMode === 'all' ? 'primary' : 'default'}>
              Бүгд ({totalSlides})
            </Badge>
          </button>
          <button
            onClick={() => setViewMode('incomplete')}
            className="cursor-pointer"
            aria-pressed={viewMode === 'incomplete'}
          >
            <Badge variant={viewMode === 'incomplete' ? 'primary' : 'default'}>
              Дуусаагүй ({totalSlides - completedCount})
            </Badge>
          </button>
        </div>
      </div>

      {/* Overall Progress */}
      <Card variant="outlined" padding="lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <SlideProgress completed={completedCount} total={totalSlides} />
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-primary">{progressPercent}%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Боловсруулалтын хувь</p>
            </div>
            <div className="w-px h-12 bg-gray-200 dark:bg-gray-700 hidden sm:block" />
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{completedCount}/{totalSlides}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Слайд дуусгасан</p>
            </div>
          </div>
        </div>
        <ProgressBar value={progressPercent} size="lg" showLabel={false} className="mt-4" />
        {completedCount === totalSlides && (
          <div className="mt-4 flex items-center justify-center gap-2 text-success">
            <CheckCircle className="w-5 h-5" aria-hidden="true" />
            <span className="font-medium">Бүх слайдуудыг дуусгалаа! 🎉</span>
          </div>
        )}
      </Card>

      {/* Sections */}
      <section aria-labelledby="sections-heading">
        <h2 id="sections-heading" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6">
          Сэдвүүд
        </h2>
        <div className="space-y-4">
          {filteredSections.map((section) => {
            const prog = getSectionProgress(section.slides);
            const isExpanded = expandedSection === section.id;
            const isComplete = prog.completed === prog.total;

            return (
              <SectionAccordion
                key={section.id}
                section={section}
                progress={prog}
                isExpanded={isExpanded}
                isComplete={isComplete}
                onToggle={() => toggleSection(section.id)}
                completedSlides={completedSlides}
                onSlideComplete={markSlideCompleted}
              />
            );
          })}
        </div>
      </section>

      {filteredSections.length === 0 && viewMode === 'incomplete' && (
        <Card variant="outlined" padding="lg" className="text-center bg-success/5 border-success/20">
          <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" aria-hidden="true" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Баяр хүргэе! 🎉
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Танд дуусаагүй слайд алга. Бүх 16 слайдыг амжилттай боловсрууллаа.
          </p>
        </Card>
      )}

      {/* Privacy Notice */}
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
          <Lock className="w-4 h-4 text-primary" aria-hidden="true" />
          Таны унших прогресс зөвхөн таны төхөөрөмж дээр (localStorage) хадгалагдана.
        </p>
      </div>
    </div>
  );
}