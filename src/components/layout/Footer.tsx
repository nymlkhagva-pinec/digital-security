'use client';

import { Shield, BookOpen, Heart, Code } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/dashboard" className="flex items-center gap-2" aria-label="Нүүр хуудас">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white">
                Кибер Аюулгүй Байдал
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              7-8-р ангийн сурагчдад зориулсан дижитал аюулгүй байдлын сургалт.
              Нууцлал хамгаалагдсан, мэдээлэл цуглуулагддаггүй.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Хурдан холбоос</h3>
            <nav aria-label="Хурдан холбоос">
              <ul className="space-y-2">
                <li>
                  <Link href="/quiz" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                    Шалгуур
                  </Link>
                </li>
                <li>
                  <Link href="/study" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                    Сурах
                  </Link>
                </li>
                <li>
                  <Link href="/tools" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                    Хэрэгсэл
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                    Толь бичиг
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Privacy & Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Нууцлал ба мэдээлэл</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                Серверт мэдээлэл явуулагддаггүй
              </li>
              <li className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                Зөвхөн localStorage ашигладаг
              </li>
              <li className="flex items-center gap-2">
                <Code className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                Нээлттэй эх код (Open Source)
              </li>
            </ul>
            <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
              <Heart className="w-3 h-3 text-error" aria-hidden="true" />
              Монголын сурагчдад зориулав
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 Кибер Аюулгүй Байдал.
          </p>
        </div>
      </div>
    </footer>
  );
}