// Glossary terms data
import { GLOSSARY_TERMS } from './constants';

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  example: string;
  slideRef: number;
  category: string;
}

export const GLOSSARY: GlossaryTerm[] = GLOSSARY_TERMS.map((t) => ({
  id: t.id,
  term: t.term,
  definition: t.definition,
  example: t.example,
  slideRef: t.slideRef,
  category: t.category,
}));

export const GLOSSARY_CATEGORIES = [
  'Бүх',
  'Эрсдэл',
  'Хамгаалалт',
  'Нууцлал',
  'Хэрэгсэл',
] as const;

export function searchGlossary(query: string): GlossaryTerm[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return GLOSSARY;

  return GLOSSARY.filter(
    (term) =>
      term.term.toLowerCase().includes(lowerQuery) ||
      term.definition.toLowerCase().includes(lowerQuery) ||
      term.example.toLowerCase().includes(lowerQuery)
  );
}

export function getGlossaryByCategory(category: string): GlossaryTerm[] {
  if (category === 'Бүх') return GLOSSARY;
  return GLOSSARY.filter((term) => term.category === category);
}