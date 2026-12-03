'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { useStorage } from '@/hooks/useStorage';
import { BookOpen, Target, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const sections = [
  { id: 'section1', title: '1. Эхлэл', questions: 5, topics: ['Нууцлал', 'Хувийн мэдээлэл', 'Дижитал мөр'] },
  { id: 'section2', title: '2. Аюулын газар', questions: 8, topics: ['Фишинг', 'Вирус', 'Хяналт', 'Онлайн танихгүй хүмүүс'] },
  { id: 'section3', title: '3. Мэдээлэл ба мөнгө', questions: 4, topics: ['Мэдээлэл худалдаачид'] },
  { id: 'section4', title: '4. Таны хамгаалалт', questions: 8, topics: ['Хүчтэй нууц үг', '2FA', 'VPN'] },
  { id: 'section5', title: '5. Хэцүү нөхцөл', questions: 5, topics: ['Зураг/чат тарагдал', 'Хакердуулсан'] },
  { id: 'section6', title: '6. Эцсийн хэсэг', questions: 5, topics: ['5 гол дүрэм', 'Өнөөдөр хийх зүйл', 'Тусламж'] },
];

export default function QuizPage() {
  const { storage, isLoaded } = useStorage();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
        Шалгуур
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Сэдэв бүртээ шалгуур эсвэл хольмог шалгуур сонгоно уу
        </p>
      </div>

      {/* Section Quizzes */}
      <section aria-labelledby="section-quizzes">
        <h2 id="section-quizzes" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6">
          Сэдэв бүрийн шалгуур
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => {
            const scoreData = storage.sectionScores[section.id];
            const best = scoreData?.best || 0;
            const attempts = scoreData?.attempts || 0;
            const passed = best >= 70;

            return (
              <Link key={section.id} href={`/quiz/${section.id}`}>
                <Card variant="outlined" padding="md" hover className="h-full flex flex-col transition-all">
                  <CardContent className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {section.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {section.questions} асуулт
                        </p>
                      </div>
                      {attempts > 0 && (
                        <Badge variant={passed ? 'success' : 'error'} size="sm">
                          {passed ? 'Сайн байна' : 'Дахин давт'}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {section.topics.map((topic) => (
                        <span key={topic} className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full">
                          {topic}
                        </span>
                      ))}
                    </div>

                    {attempts > 0 && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600 dark:text-gray-400">Хамгийн өндөр оноо</span>
                          <span className="font-bold text-gray-900 dark:text-gray-100">{best}%</span>
                        </div>
                        <ProgressBar value={best} size="sm" showLabel={false} color={passed ? 'success' : 'error'} />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {attempts} оролдлого
                        </p>
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between">
                      <Button variant={attempts > 0 ? 'secondary' : 'primary'} size="sm" fullWidth>
                        {attempts > 0 ? 'Дахин эхлэх' : 'Эхлэх'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Final Quiz */}
      <section aria-labelledby="final-quiz">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary-hover p-8">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Хольмог шалгуур
              </h2>
              <p className="text-primary-light mt-1">
                Бүх 6 сэдэвтээс 15 санамсаргүй асуулт. Сэдэв бүрт үр дүн гаргагдана.
              </p>
            </div>
            <Link href="/quiz/final">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Эхлэх
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] opacity-20" aria-hidden="true" />
        </div>
      </section>

      {/* Privacy Notice */}
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Асуултууд ба хариулууд бүрэн санамсаргүй эрэмбэлэгдэнэ. Үр дүн localStorage-д хадгалагдана.
        </p>
      </div>
    </div>
  );
}