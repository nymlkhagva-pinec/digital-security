'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { BookOpen, Target, Sparkles, Wrench, Book, Award, Home } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Дэшборд', icon: BookOpen },
  { href: '/quiz', label: 'Шалгуур', icon: Target },
  { href: '/study', label: 'Сурах', icon: Sparkles },
  { href: '/tools', label: 'Хэрэгсэл', icon: Wrench },
  { href: '/glossary', label: 'Толь бичиг', icon: Book },
  ,
];

function MobileNavContent() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800" aria-label="Доод талын навигаци">
      <div className="grid grid-cols-3 gap-1 px-2 py-2">
        {navItems.slice(0, 3).map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-colors ${
              pathname === item.href
                ? 'text-primary bg-primary/10'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            <item.icon className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1 px-2 pb-2">
        {navItems.slice(3).map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-colors ${
              pathname === item.href
                ? 'text-primary bg-primary/10'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            <item.icon className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function MobileNav() {
  return (
    <Suspense fallback={<nav className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800" aria-hidden="true" />}>
      <MobileNavContent />
    </Suspense>
  );
}