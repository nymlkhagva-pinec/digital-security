// Section metadata for the quiz and dashboard
import type { Section } from './questions';

export const SECTIONS: Section[] = [
  {
    id: 'section1',
    title: '1. Эхлэл',
    slides: [1, 2, 3],
    topics: ['Нууцлал юу вэ', 'Хувийн мэдээлэл', 'Дижитал мөр'],
  },
  {
    id: 'section2',
    title: '2. Аюулын газар',
    slides: [4, 5, 6, 7],
    topics: ['Фишинг', 'Вирус ба хортой програм', 'Хяналт ба хэт их хуваалцах', 'Онлайн танихгүй хүмүүс'],
  },
  {
    id: 'section3',
    title: '3. Мэдээлэл ба мөнгө',
    slides: [8],
    topics: ['Мэдээлэл худалдаачид'],
  },
  {
    id: 'section4',
    title: '4. Таны хамгаалалт',
    slides: [9, 10, 11],
    topics: ['Хүчтэй нууц үг', '2FA', 'VPN ба браузерын тохиргоо'],
  },
  {
    id: 'section5',
    title: '5. Хэцүү нөхцөл',
    slides: [12, 13],
    topics: ['Зураг/чат тарагдал', 'Хакердуулсан тохиолдол'],
  },
  {
    id: 'section6',
    title: '6. Эцсийн хэсэг',
    slides: [14, 15, 16],
    topics: ['5 гол дүрэм', 'Өнөөдөр хийх зүйл', 'Тусламж ба эх сурвалж'],
  },
];

export const FINAL_SECTION: Section = {
  id: 'final',
  title: 'Бүгдийг нэг дор (Хальгас)',
  slides: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  topics: ['Бүх сэдэв'],
};

export const ALL_SECTIONS = [...SECTIONS, FINAL_SECTION];

export function getSectionById(id: string): Section | undefined {
  return ALL_SECTIONS.find((s) => s.id === id);
}

export function getSectionQuestionsCount(questions: import('./questions').Question[], sectionId: string): number {
  return questions.filter((q) => q.section === sectionId).length;
}