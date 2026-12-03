'use client';

import { Filter, X } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface Category {
  id: string;
  label: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (categoryId: string) => void;
}

export function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hidden sm:inline-flex">
        <Filter className="w-4 h-4" aria-hidden="true" />
        Ангилал:
      </span>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Ангилал сонгох">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onChange(category.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selected === category.id
                ? 'bg-primary text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            aria-pressed={selected === category.id}
          >
            {category.label}
            <span className={`px-1.5 py-0.5 text-xs rounded-full ${
              selected === category.id
                ? 'bg-white/20'
                : 'bg-gray-200 dark:bg-gray-700'
            }`}>
              {category.count}
            </span>
          </button>
        ))}
      </div>
      {selected !== 'all' && (
        <button
          onClick={() => onChange('all')}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          aria-label="Бүх ангилал харуулах"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}