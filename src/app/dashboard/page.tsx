'use client';

import Link from 'next/link';
import { useStorage } from '@/hooks/useStorage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge, BadgeCard } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useBadges } from '@/hooks/useBadges';
import { Shield, BookOpen, Sparkles, Wrench, Book, Award, Target, RotateCcw, CheckCircle, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const dashboardCards = [
  {
    name: 'Сэдэв бүрийн шалгуур',
    description: '6 сэдэв, тус бүр 4-8 асуулт. Санамсаргүй эрэмбэлэлт.',
    icon: BookOpen,
    href: '/quiz',
    color: 'primary',
  },
  {
    name: 'Хольмог шалгуур',
    description: 'Бүх сэдэвтээс 15 асуулт. Сэдэв бүрт үр дүн.',
    icon: Target,
    href: '/quiz/final',
    color: 'accent',
  },
  {
    name: 'Сурах',
    description: '16 слайд, 6 сэдэв. Слайд бүрт мөх асуулттай.',
    icon: Sparkles,
    href: '/study',
    color: 'success',
  },
  {
    name: 'Хэрэгсэл',
    description: 'Нууц үгийн хүч, чек-лист, геотаг заавар, haveibeenpwned.',
    icon: Wrench,
    href: '/tools',
    color: 'warning',
  },
  {
    name: 'Толь бичиг',
    description: '12 түлхүүр үг: Фишинг, 2FA, VPN, Малвар, Геотаг...',
    icon: Book,
    href: '/glossary',
    color: 'info',
  },
];

const iconColors: Record<string, string> = {
  primary: 'bg-primary-light text-primary dark:bg-primary/20',
  accent: 'bg-accent-light text-accent dark:bg-accent/20',
  success: 'bg-green-100 text-green-500 dark:bg-green-900/30',
  warning: 'bg-amber-100 text-amber-500 dark:bg-amber-900/30',
  info: 'bg-blue-100 text-blue-500 dark:bg-blue-900/30',
};

export default function DashboardPage() {
  const { storage, isLoaded } = useStorage();
  const { earnedBadges, getProgress } = useBadges();
  const progress = getProgress();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const userName = storage.userName || 'Сурагч';
  const completedSlides = storage.completedSlides.length;
  const totalAttempts = Object.values(storage.sectionScores).reduce((sum, s) => sum + s.attempts, 0);
  const bestOverallScore = Math.max(0, ...Object.values(storage.sectionScores).map(s => s.best));

  return (
    <div className="space-y-5 sm:space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
            Сайн уу!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Дэшборд — таны сургалтын төв. Доорх хэсгүүдээс сонгоно уу.
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="outlined" padding="md">
          <CardContent className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{totalAttempts}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Шалгууруудын оролдлого</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="outlined" padding="md">
          <CardContent className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-500" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{bestOverallScore}%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Хамгийн өндөр оноо</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="outlined" padding="md">
          <CardContent className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-500" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{completedSlides}/16</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Уншсан слайд</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="outlined" padding="md">
          <CardContent className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/20 flex items-center justify-center">
              <Award className="w-6 h-6 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{progress.earned}/9</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Авсан знаг</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Cards */}
      <section aria-labelledby="dashboard-sections">
        <h2 id="dashboard-sections" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6">
          Үндсэн хэсгүүд
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dashboardCards.map((card) => (
            <Link key={card.name} href={card.href}>
              <Card variant="outlined" padding="lg" hover className="h-full flex flex-col transition-all group">
                <CardContent className="flex flex-col h-full">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${iconColors[card.color]}`}>
                    <card.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {card.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 flex-1 mb-4">
                    {card.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary font-medium group-hover:underline">
                      Эхлэх
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" aria-hidden="true" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Badges */}
      {earnedBadges.length > 0 && (
        <section aria-labelledby="recent-badges">
          <div className="flex items-center justify-between mb-4">
            <h2 id="recent-badges" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
              Ажилласан знагууд
            </h2>
            <Link href="/progress">
              <Button variant="ghost" size="sm">
                Бүгдийг харах <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {earnedBadges.slice(0, 5).map((badge) => (
              <BadgeCard key={badge.id} badge={badge} size="sm" />
            ))}
            {earnedBadges.length > 5 && (
              <Card variant="outlined" padding="md" className="flex items-center justify-center text-primary font-medium">
                +{earnedBadges.length - 5} зэрэг
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Section Progress */}
      <section aria-labelledby="section-progress">
        <h2 id="section-progress" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6">
          Сэдэвийн прогресс
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'section1', title: '1. Эхлэл', questions: 5 },
            { id: 'section2', title: '2. Аюулын газар', questions: 8 },
            { id: 'section3', title: '3. Мэдээлэл ба мөнгө', questions: 4 },
            { id: 'section4', title: '4. Таны хамгаалалт', questions: 8 },
            { id: 'section5', title: '5. Хэцүү нөхцөл', questions: 5 },
            { id: 'section6', title: '6. Эцсийн хэсэг', questions: 5 },
          ].map((section) => {
            const scoreData = storage.sectionScores[section.id];
            const best = scoreData?.best || 0;
            const attempts = scoreData?.attempts || 0;
            const passed = best >= 70;

            return (
              <Link key={section.id} href={`/quiz/${section.id}`}>
                <Card variant="outlined" padding="md" hover className="transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        {section.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {section.questions} асуулт {attempts > 0 ? `• ${attempts} оролдлого` : ''}
                      </p>
                    </div>
                    {attempts > 0 && (
                      <div className="text-right">
                        <p className={`font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                          {best}%
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {passed ? 'Сайн байна' : 'Дахин давт'}
                        </p>
                      </div>
                    )}
                  </div>
                  {attempts > 0 && (
                    <ProgressBar value={best} size="sm" showLabel={false} color={passed ? 'success' : 'error'} className="mt-3" />
                  )}
                  {attempts === 0 && (
                    <Button variant="secondary" size="sm" fullWidth className="mt-3">
                      Эхлэх
                    </Button>
                  )}
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Privacy Notice */}
      <div className="mt-12 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-primary" aria-hidden="true" />
          Таны бүх мэдээлэл (нэр, оноо, знагууд) зөвхөн таны төхөөрөмж дээр хадгалагдана.
          Серверт явуулагддаггүй. Нууцлал хамгаалагдсан.
        </p>
      </div>
    </div>
  );
}