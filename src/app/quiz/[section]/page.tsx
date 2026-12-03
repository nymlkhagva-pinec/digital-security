import { SectionQuizClient } from './SectionQuizClient';

const sectionInfo: Record<string, { title: string; totalQuestions: number; topics: string[] }> = {
  section1: { title: '1. Эхлэл', totalQuestions: 5, topics: ['Нууцлал', 'Хувийн мэдээлэл', 'Дижитал мөр'] },
  section2: { title: '2. Аюулын газар', totalQuestions: 8, topics: ['Фишинг', 'Вирус', 'Хяналт', 'Онлайн танихгүй хүмүүс'] },
  section3: { title: '3. Мэдээлэл ба мөнгө', totalQuestions: 4, topics: ['Мэдээлэл худалдаачид'] },
  section4: { title: '4. Таны хамгаалалт', totalQuestions: 8, topics: ['Хүчтэй нууц үг', '2FA', 'VPN'] },
  section5: { title: '5. Хэцүү нөхцөл', totalQuestions: 5, topics: ['Зураг/чат тарагдал', 'Хакердуулсан'] },
  section6: { title: '6. Эцсийн хэсэг', totalQuestions: 5, topics: ['5 гол дүрэм', 'Өнөөдөр хийх зүйл', 'Тусламж'] },
};

// Generate static params for static export
export function generateStaticParams() {
  return Object.keys(sectionInfo).map((section) => ({ section }));
}

interface SectionQuizPageProps {
  params: Promise<{ section: string }>;
}

export default async function SectionQuizPage({ params }: SectionQuizPageProps) {
  const { section } = await params;
  return <SectionQuizClient sectionId={section} />;
}