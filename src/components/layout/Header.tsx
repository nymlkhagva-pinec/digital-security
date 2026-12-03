'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStorage } from '@/hooks/useStorage';
import { Shield, Menu, X, User, BookOpen, Target, Sparkles, Wrench, Book, Award, ArrowRight } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Дэшборд', icon: BookOpen },
  { href: '/quiz', label: 'Викторин', icon: Target },
  { href: '/study', label: 'Сургалт', icon: Sparkles },
  { href: '/tools', label: 'Хэрэгсэл', icon: Wrench },
  { href: '/glossary', label: 'Товчоон', icon: Book },
  { href: '/progress', label: 'Эрдэмтэн', icon: Award },
];

export function Header() {
  const { storage, setUserName, clearStorage } = useStorage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Үндсэн навигаци">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2" aria-label="Нүүр хуудас">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:block">
              Кибер Аюулгүй Байдал
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
              >
                <item.icon className="w-4 h-4" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </div>

          {/* User Menu / Mobile Menu Button */}
          <div className="flex items-center gap-4">
            {storage.userName && (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{storage.userName}</span>
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 py-2 animate-scale-in">
                    <Link
                      href="/"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      Нэр солих
                    </Link>
                    <button
                      onClick={() => { clearStorage(); setUserMenuOpen(false); }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-error hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                      Бүх мэдээлэл устгах
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Меню нээх"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800 animate-slide-down">
            <div className="flex flex-col gap-2">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
              {!storage.userName && (
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary font-medium hover:bg-primary/10"
                >
                  <User className="w-5 h-5" aria-hidden="true" />
                  Нэвтрэх / Бүртгүүлэх
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}