'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, BookOpen, Wrench, Book, Award, Sparkles, Target, Lock } from 'lucide-react';
import { useStorage } from '@/hooks/useStorage';

const features = [
  {
    name: 'Сэдэв бүрийн шалгуур',
    description: '6 сэдэв, тус бүр 4-8 асуулт. Санамсаргүй эрэмбэлэлт, миний хариу',
    icon: BookOpen,
    href: '/quiz',
  },
  {
    name: 'Хольмог шалгуур',
    description: 'Бүх сэдэвтээс 15 асуулт. Сэдэв бүрт "Сайн байна/Дахин давт" үр дүн',
    icon: Target,
    href: '/quiz/final',
  },
  {
    name: 'Сурах',
    description: '16 слайд, 6 сэдэв. Слайд бүрт мөх асуулттай. Уншсан слайдуудын хуваарилалт',
    icon: Sparkles,
    href: '/study',
  },
  {
    name: 'Хэрэгсэл',
    description: 'Нууц үгийн хүч шалгагч, нууцлалын чек-лист, геотаг арилгах заавар, haveibeenpwned линк',
    icon: Wrench,
    href: '/tools',
  },
  {
    name: 'Толь бичиг',
    description: '12 түлхүүр үг (Фишинг, 2FA, VPN, Малвар, Геотаг, Тракер, Data Broker, Пасфраз, SIM-swap, Инкогнито, Рэнсомвеэр, haveibeenpwned)',
    icon: Book,
    href: '/glossary',
  },
];

const stats = [
  { value: '16', label: 'Слайд' },
  { value: '50', label: 'Асуулт' },
  { value: '6', label: 'Сэдэв' },
  { value: '9', label: 'Знаг' },
];

export default function LandingPage() {
  const { isLoaded } = useStorage();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center text-center px-3 sm:px-4">
      {/* Hero Section */}
      <div className="max-w-3xl w-full space-y-6 sm:space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
              Кибер Аюулгүй Байдал
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 mt-1">
              7-8-р ангийн сурагчдад зориулсан
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed px-2">
          Дижитал дэлхийд өөрийгөө хэрхэн хамгаалах вэ? Фишинг, вирус, нууц үг, 2FA, VPN, геотаг зэрэг
          талаар тоглоомтой сурцагائية. Нууцлал хамгаалагдсан, мэдээлэл цуглуулагддаггүй.
        </p>

        {/* Start Button */}
        <Link href="/dashboard">
          <Button size="lg" className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg">
            Эхлэх
            <span aria-hidden="true"> →</span>
          </Button>
        </Link>

        {/* Privacy Notice */}
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1.5 sm:gap-2">
          <Lock className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
          Нууцлал хамгаалагдсан. Мэдээлэл цуглуулагддаггүй. Зөвхөн localStorage ашигладаг.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl mt-8 sm:mt-12 animate-slide-up">
        {stats.map((stat) => (
          <Card key={stat.label} variant="outlined" padding="sm" className="text-center">
            <CardContent>
              <p className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Features Preview */}
      <section className="mt-10 sm:mt-16 w-full max-w-5xl animate-slide-up" aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-xl sm:text-2xl font-bold text-center text-gray-900 dark:text-gray-100 mb-5 sm:mb-8">
          Үндсэн чиншүүд
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {features.map((feature) => (
            <Link
              key={feature.name}
              href={feature.href}
              className="group"
            >
              <Card variant="outlined" padding="sm" hover className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-card-hover">
                <CardContent className="flex flex-col h-full">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary-light dark:bg-primary/20 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 transition-transform">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-1.5 sm:mb-2">
                    {feature.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex-1">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}