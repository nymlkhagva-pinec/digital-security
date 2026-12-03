'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/hooks/useStorage';
import { useDebounce } from '@/hooks/useDebounce';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { TermCard } from '@/components/glossary/TermCard';
import { SearchInput } from '@/components/glossary/SearchInput';
import { CategoryFilter } from '@/components/glossary/CategoryFilter';
import { Book, Search, Filter, CheckCircle, Eye, BookOpen } from 'lucide-react';

const terms = [
  {
    id: 'phishing',
    term: 'Фишинг (Phishing)',
    definition: 'Хулгай мэйл, СМС, вэбсайт ашиглан нууц үг, картын мэдээлэл, хувийн мэдээлэл гомдлох сай버 халдвар.',
    example: '"Таны данс блоклогдлоо" гэсэн мэйл ирж, нэвтрэх линк дараачвал хакерууд дансандаа нэвтрэнэ.',
    category: 'threats',
    slideRef: 4,
    related: ['social_engineering', 'smishing']
  },
  {
    id: '2fa',
    term: '2FA / Хоёр факторын баталгаажуулалт (Two-Factor Authentication)',
    definition: 'Нэвтрэхэд нууц үг + дараагийн фактор (SMS код, Authenticator апп, биометрик) шаарддаг аюулгүй байдлын арга.',
    example: 'Google Authenticator апп ашиглан 30 секунд бүр солигдог 6 оронтой код оруулах.',
    category: 'protection',
    slideRef: 12,
    related: ['password_manager', 'passphrase']
  },
  {
    id: 'vpn',
    term: 'VPN (Virtual Private Network)',
    definition: 'Интернэт хөдөлгөөнөө шифрлэн, IP хаягаа нуух, публик Wi-Fi дээр аюулгүй холболт үүсгэх технологи.',
    example: 'Кафэгийн Wi-Fi-гаар банкны апп руугаа нэвтрэхэд VPN идэвхжүүлэх.',
    category: 'protection',
    slideRef: 14,
    related: ['encryption', 'tracking']
  },
  {
    id: 'malware',
    term: 'Малвэйр (Malware / Вредоносное ПО)',
    definition: 'Төхөөрөмжийг бооллох, мэдээлэл татгах, зарим үйлдлийг атуулах зориулалттай муу программ (вирус, троян, рэнсомвеэр зэрэг).',
    example: 'Танихгүй нутагтах файл татаж ажлуулсны дараа компьютер аялал жуулчлал, файлнууд шифрлэгдлээ.',
    category: 'threats',
    slideRef: 5,
    related: ['ransomware', 'virus']
  },
  {
    id: 'geotag',
    term: 'Геотаг (Geotag / EXIF GPS)',
    definition: 'Зурганд нэмэгдсэн GPS координат (гүр°, урт°), камераны мэдээлэл, огноо зэрэг EXIF мета мэдээлэл.',
    example: 'Гэртээ авсан зурагт геотаг байгаагаар хүн бүр таны хаана амьдардаг вэ гэдгийг мэдэх боломжтой.',
    category: 'privacy',
    slideRef: 7,
    related: ['exif', 'metadata']
  },
  {
    id: 'tracker',
    term: 'Тракер (Tracker)',
    definition: 'Вэбсайт, аппууд таньд хэн байгаа, юу үзсэн, хэрхэн ходиж байгаагbijилдэг жижиг код/кукийн технологи.',
    example: 'Facebook Pixel, Google Analytics зэрэг талбарууд таны бодит нэрийг мэдэхгүй ч замаар дагаж мэднэ.',
    category: 'privacy',
    slideRef: 2,
    related: ['cookies', 'fingerprinting']
  },
  {
    id: 'data_broker',
    term: 'Мэдээлэл худалдаач (Data Broker)',
    definition: 'Хэрэглэгчийн мэдээлэл (имэйл, утга, замаар, худалдааны түүх) цуглуулж, 3-р таллуудад зардаг/худалдаг компаниуд.',
    example: 'Таны имэйл хаяг яагаад спам мэйл хүлээж байгаа вэ? Мэдээлэл худалдаачдаас ирсэн байж магадгүй.',
    category: 'privacy',
    slideRef: 9,
    related: ['tracking', 'privacy_settings']
  },
  {
    id: 'passphrase',
    term: 'Пасфрэйз (Passphrase)',
    definition: '3-5 санамсаргүй үгээс бүрдсэн, нарийвчлалтай нь уншигдах, энтропи өндөр нууц үг (Diceware аргаар).',
    example: 'horse-battery-staple-correct — энэ нь 8 тэмдэгттэй нууц үгээс ихэвчлэн хүчтэй.',
    category: 'protection',
    slideRef: 11,
    related: ['2fa', 'password_manager', 'entropy']
  },
  {
    id: 'sim_swap',
    term: 'SIM-swap (СИМ солих хулгай)',
    definition: 'Хулгайч утасны компанийн ажилтанд "СИМ карт алдаж байна" гэж өгүүлж, таны дугаарыг өөрийн СИМ руу шилжүүлнэ.',
    example: '2FA код SMS-ээр ирэхэд SIM-swap хийгдэвэл код хулгайчдад очно.',
    category: 'threats',
    slideRef: 13,
    related: ['2fa', 'phishing']
  },
  {
    id: 'incognito',
    term: 'Инкогнито / Приват горим (Incognito / Private Mode)',
    definition: 'Браузерт түүх, куки, хайлтын мэдээлэл хадгалагдахгүй байх режим. Гэхдээ ISP, ажилтан, вэбсайт тавгүй.',
    example: 'Эрхэм нэвтрэх, нэг удаагийн хайлт хийхэд ашиглагддаг. Гэхдээ VPN-аас өөр аюулгүй байдал өгдөггүй.',
    category: 'privacy',
    slideRef: 3,
    related: ['vpn', 'tracker']
  },
  {
    id: 'ransomware',
    term: 'Рэнсомвеэр (Ransomware)',
    definition: 'Файлуудыг шифрлэн, сэргээхийн тулд мөнгө (биткойн зэрэг) шаардаг малвар. "Мөнгөн дүрэм" гэж нэрлэдэг.',
    example: 'Байгууллагын бүх файл шифрлэгдсэн, "1000$ биткойн илгээвэл atлах код өгнө" гэсэн мэдэгдэх ирсэн.',
    category: 'threats',
    slideRef: 6,
    related: ['malware', 'backup']
  },
  {
    id: 'haveibeenpwned',
    term: 'Have I Been Pwned (HIBP)',
    definition: 'Таньд нийтлэгдсэн мэдээлэл (имэйл, нууц үг, утасны дугаар) линклэгдсэн эсэхийг шалгах чинж албан ёсны вэбсайт (haveibeenpwned.com).',
    example: 'Имэйлээ оруулж "pwned" гэсэн үр дүн гарвал: дараагийн нууц үг солих, 2FA идэвхжүүлэх.',
    category: 'tools',
    slideRef: 10,
    related: ['password_manager', 'data_broker']
  },
];

const categories = [
  { id: 'all', label: 'Бүгд', count: terms.length },
  { id: 'threats', label: 'Аюул / Халдвар', count: terms.filter(t => t.category === 'threats').length },
  { id: 'protection', label: 'Хамгаалалт', count: terms.filter(t => t.category === 'protection').length },
  { id: 'privacy', label: 'Нууцлал', count: terms.filter(t => t.category === 'privacy').length },
  { id: 'tools', label: 'Хэрэгсэл', count: terms.filter(t => t.category === 'tools').length },
];

const categoryColors = {
  threats: 'error',
  protection: 'success',
  privacy: 'info',
  tools: 'warning',
};

export default function GlossaryPage() {
  const { storage, markTermViewed, isLoaded } = useStorage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | string>('all');
  const [viewedTerms, setViewedTerms] = useState<Set<string>>(new Set());

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    if (isLoaded) {
      setViewedTerms(new Set(storage.termsViewed || []));
    }
  }, [isLoaded, storage.termsViewed]);

  const handleTermView = (termId: string) => {
    const newViewed = new Set(viewedTerms);
    newViewed.add(termId);
    setViewedTerms(newViewed);
    markTermViewed(termId);
  };

  const filteredTerms = terms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      term.definition.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      term.example.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const viewedCount = viewedTerms.size;

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3">
            <Book className="w-7 h-7 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
            Толь бичиг
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            12 түлхүүр үг — кибер аюулгүй байдлын зарчмыг ойлгоход тусална
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-success" aria-hidden="true" />
            Уншсан: {viewedCount}/12
          </span>
        </div>
      </div>

      {/* Search & Filter */}
      <Card variant="outlined" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Үг, тодорхойлолт, жишээ нь хайх..."
            className="flex-1"
          />
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>
      </Card>

      {/* Stats Bar */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <span>{filteredTerms.length} үг олдлоо</span>
        {debouncedSearch && (
          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
            "<span className="font-mono">{debouncedSearch}</span>" хайлт
          </span>
        )}
        {selectedCategory !== 'all' && (
          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
            Ангилал: {categories.find(c => c.id === selectedCategory)?.label}
          </span>
        )}
      </div>

      {/* Terms Grid */}
      <section aria-labelledby="terms-list">
        <h2 id="terms-list" className="sr-only">Түлхүүр үгийн жагсаалт</h2>
        {filteredTerms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTerms.map(term => (
              <TermCard
                key={term.id}
                term={term}
                isViewed={viewedTerms.has(term.id)}
                onView={handleTermView}
                categoryColor={categoryColors[term.category as keyof typeof categoryColors] || 'info'}
              />
            ))}
          </div>
        ) : (
          <Card variant="outlined" padding="lg" className="text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" aria-hidden="true" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Үг олдсонгүй
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Хайлтын үг эсвэл ангилалыг засаж дахин оролдоно уу.
            </p>
          </Card>
        )}
      </section>

      {/* All Viewed Notice */}
      {viewedCount === terms.length && (
        <Card variant="outlined" padding="lg" className="bg-success/5 border-success/20 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-success" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Бүх 12 түлхүүр үгийг уншлаа! 🎉
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Та кибер аюулгүй байдлын гол зарчмуудыг бүгдийг нь ойлголоо.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Legend */}
      <Card variant="outlined" padding="md" className="bg-gray-50 dark:bg-gray-800/50">
        <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">Ангилалын өнгө код:</p>
        <div className="flex flex-wrap gap-4 text-sm">
          {Object.entries(categoryColors).map(([cat, color]) => (
            <span key={cat} className="flex items-center gap-1.5">
              <Badge variant={color as any} size="sm">●</Badge>
              {categories.find(c => c.id === cat)?.label}
            </span>
          ))}
        </div>
      </Card>

      {/* Privacy Notice */}
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" aria-hidden="true" />
          Уншсан үгийн жагсаалт зөвхөн таны төхөөрөмж дээр хадгалагдана (localStorage).
        </p>
      </div>
    </div>
  );
}