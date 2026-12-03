'use client';

import { BookOpen, CheckCircle, Circle, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Term {
  id: string;
  term: string;
  definition: string;
  example: string;
  category: string;
  slideRef: number;
  related: string[];
}

interface TermCardProps {
  term: Term;
  isViewed: boolean;
  onView: (termId: string) => void;
  categoryColor: string;
}

export function TermCard({ term, isViewed, onView, categoryColor }: TermCardProps) {
  return (
    <Card
      variant={isViewed ? 'elevated' : 'outlined'}
      padding="md"
      className={`transition-all h-full ${isViewed ? 'border-success/30 bg-success/5' : 'hover:border-primary/50'}`}
      onClick={() => onView(term.id)}
    >
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {term.term}
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant={categoryColor as any} size="sm">
                {term.category}
              </Badge>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Слайд #{term.slideRef}
              </span>
            </div>
          </div>
          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isViewed
              ? 'bg-success/10 text-success'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
          }">
            {isViewed ? (
              <CheckCircle className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4" aria-hidden="true" />
            )}
          </div>
        </div>

        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {term.definition}
        </p>

        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Жишээ:</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 italic">
            {term.example}
          </p>
        </div>

        {term.related.length > 0 && (
          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
              Холбоотой үгс:
            </p>
            <div className="flex flex-wrap gap-1">
              {term.related.map(relatedId => (
                <span
                  key={relatedId}
                  className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full cursor-pointer hover:bg-primary/20"
                >
                  {relatedId}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Товч дарж дэлгэрэнгүй үзнэ үү
          </span>
          <BookOpen className="w-4 h-4 text-gray-400" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}