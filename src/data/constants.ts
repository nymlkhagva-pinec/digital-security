// Design tokens and constants for the cybersecurity education website

export const COLORS = {
  primary: '#0d9488',      // Teal 600
  primaryHover: '#0f766e', // Teal 700
  primaryLight: '#ccfbf1', // Teal 50
  accent: '#f97316',       // Orange 500
  accentHover: '#ea580c',  // Orange 600
  accentLight: '#ffedd5',  // Orange 50
  success: '#16a34a',      // Green 600
  error: '#dc2626',        // Red 600
  warning: '#f59e0b',      // Amber 500
} as const;

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const;

export const QUESTION_TYPES = [
  'multiple_choice',
  'true_false',
  'scenario',
  'multi_select',
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export const STORAGE_KEYS = {
  USER_NAME: 'cybersec_userName',
  SECTION_SCORES: 'cybersec_sectionScores',
  COMPLETED_SLIDES: 'cybersec_completedSlides',
  BADGES: 'cybersec_badges',
  CHECKLIST: 'cybersec_checklist',
  LAST_QUIZ: 'cybersec_lastQuiz',
  TOOLS_USED: 'cybersec_toolsUsed',
  TERMS_VIEWED: 'cybersec_termsViewed',
  FINAL_SCORE: 'cybersec_finalScore',
} as const;

export const SECTIONS = [
  { id: 'section1', title: '1. Эхлэл', order: 1 },
  { id: 'section2', title: '2. Аюулын газар', order: 2 },
  { id: 'section3', title: '3. Мэдээлэл ба мөнгө', order: 3 },
  { id: 'section4', title: '4. Таны хамгаалалт', order: 4 },
  { id: 'section5', title: '5. Хэцүү нөхцөл', order: 5 },
  { id: 'section6', title: '6. Эцсийн хэсэг', order: 6 },
  { id: 'final', title: 'Бүгдийг нэг дор (Хальгас)', order: 7 },
] as const;

export const BADGE_DEFINITIONS = [
  {
    id: 'starter',
    name: 'Эхлэл дуусгагч',
    description: '1-р сэдвийн викторин дуусгасан',
    icon: '🎯',
    criteria: { type: 'section_complete', section: 'section1' },
  },
  {
    id: 'phishing_master',
    name: 'Фишинг ньтэрч',
    description: '2-р сэдвийн викторинд 100% оноо авсан',
    icon: '🎣',
    criteria: { type: 'perfect_score', section: 'section2' },
  },
  {
    id: 'password_master',
    name: 'Нууц үгийн мастер',
    description: 'Хүчтэй нууц үг асуултанд зөв хариулсан',
    icon: '🔐',
    criteria: { type: 'question_correct', questionId: 'q4_1' },
  },
  {
    id: 'vpn_expert',
    name: 'VPN эрдэмтэн',
    description: '4-р сэдвийн викторин дуусгасан',
    icon: '🛡️',
    criteria: { type: 'section_complete', section: 'section4' },
  },
  {
    id: 'mixed_champion',
    name: 'Халгас алдарт',
    description: 'Хальгас викторинд 80%-аас дээш оноо авсан',
    icon: '🏆',
    criteria: { type: 'final_score', minScore: 80 },
  },
  {
    id: 'family_guide',
    name: 'Гэр бүрийг заагч',
    description: '"Өнөөдөр хийх нэг зүйл"-ийг хуваалцасан',
    icon: '👨‍👩‍👧‍👦',
    criteria: { type: 'action', action: 'share_daily_tip' },
  },
  {
    id: 'study_scholar',
    name: 'Сургалт эрдэнэ',
    description: 'Бүх 16 слайдыг уншсан',
    icon: '📚',
    criteria: { type: 'all_slides_complete' },
  },
  {
    id: 'tool_user',
    name: 'Хэрэгсэл хэрэглэгч',
    description: 'Бүх 3 хэрэгсэл нэг удаа ашигласан',
    icon: '🛠️',
    criteria: { type: 'all_tools_used' },
  },
  {
    id: 'glossary_master',
    name: 'Товчоон эрдэмтэн',
    description: 'Бүх 12 түлхүүр үгийг уншсан',
    icon: '📖',
    criteria: { type: 'all_terms_viewed' },
  },
] as const;

export const GLOSSARY_TERMS = [
  {
    id: 'phishing',
    term: 'Фишинг',
    definition: 'Хуурамч вэбсайт, имэйл эсвэл мессеж ашиглан хэрэглэгчийн нууц мэдээлэл (нууц үг, банкны карт зэрэг) хулгайлах сай버 ёрөөл.',
    example: '"Таны данс хаагдах гэж байна! Энэ линк дээр дарж баталгаажуулна уу" г.м. мессеж.',
    slideRef: 4,
    category: 'Эрсдэл',
  },
  {
    id: 'twofa',
    term: '2FA (Хоёр факторын баталгаажуулалт)',
    definition: 'Нэвтрэлтийн үед нууц үгээс гадна нэг удаагийн код (аутентикатор апп, SMS) шаардаж, дансыг илүү хамгаалах арга.',
    example: 'Google Authenticator, Authy ашиглан 30 секунд бүр солигдодог код үүсгэх.',
    slideRef: 10,
    category: 'Хамгаалалт',
  },
  {
    id: 'vpn',
    term: 'VPN (Виртюел приват сүлжээ)',
    definition: 'Интернэт холболтыг шифрлэн, IP хаягыг нуух, нийтийн Wi-Fi дээр аюулгүй серфин хийх технологи.',
    example: 'Кафэд байхдаа VPN асааж банкны апп ашиглах.',
    slideRef: 11,
    category: 'Хамгаалалт',
  },
  {
    id: 'malware',
    term: 'Малвар (Хортой програм)',
    definition: 'Төхөөрөмжлүүдийг бохирдох, мэдээлэл хулгайлах, эсвэл хяналт эзлэх зорилготой буруу программчлал (вирус, рэнсомвеэр, спайвеэр зэрэг).',
    example: '"Үнэгүй тоглоом" гээд татаж авсан .exe файл вирус байж болно.',
    slideRef: 5,
    category: 'Эрсдэл',
  },
  {
    id: 'geotag',
    term: 'Геотаг (Зургийн байршил)',
    definition: 'Зургийн EXIF мэдээлэлд хадгалагдсан GPS координат (байршил, огноо, төхөөрөмж). Нийтлэхээс өмнө арилгах ёстой.',
    example: 'Утасны камерагаар авах зурагт автоматиар байршил хадгалагдана.',
    slideRef: 6,
    category: 'Нууцлал',
  },
  {
    id: 'tracker',
    term: 'Тракер (Дагч)',
    definition: 'Вэбсайтууд, аппууд хэрэглэгчийн үйлдлийг (клик, скролл, хайлт, хугацаа) дагаж, профайл бүрдүүлэх скрипт/күүки.',
    example: 'Facebook Pixel, Google Analytics зэрэг.',
    slideRef: 6,
    category: 'Нууцлал',
  },
  {
    id: 'data_broker',
    term: 'Мэдээлэл худалдаачид (Data Broker)',
    definition: 'Хүмүүсийн хувийн мэдээллийг цуглуулж, зарлагч компаниудад зараад орлого олгох байгууллагууд.',
    example: 'Таны хайлтын түүх, зах зээлийн зүйлс, байршил мэдээлэл худалдагдаж болно.',
    slideRef: 8,
    category: 'Эрсдэл',
  },
  {
    id: 'passphrase',
    term: 'Пасфраз (Нууц үгийн хууравч)',
    definition: '4-6 санамсаргүй үгийг холбоос үүсгэсэн урт, нарийвчлалтай нууц үг. Товч нууц үгээс илүү хүчтэй, санах ойлгомжтой.',
    example: 'морь-цай-нар-гэр-77',
    slideRef: 9,
    category: 'Хамгаалалт',
  },
  {
    id: 'sim_swap',
    term: 'SIM-солилцоо (SIM-swap)',
    definition: 'Хулгайлагч телеком компанийн ажилтанд дараалалдуулан таны утасны дугаарыг өөрийн SIM-картруу шилжүүлж, 2FA код, нууц үг сэргээх линк зэргээ авчрахад ашиглах арга.',
    example: 'Дуудах нь ирэхгүй, данс нэвтрэхгүй бол SIM-swap байж болно.',
    slideRef: 10,
    category: 'Эрсдэл',
  },
  {
    id: 'incognito',
    term: 'Инкогнито горим (Нууцлалын горим)',
    definition: 'Браузерын түүх, күүки, формын мэдээлэл локалдаа хадгалагдахгүй байх горим. Гэвч IP хаяг, интернэт үйлчлүүлэгч, вэбсайтууд л дагаж болно.',
    example: 'Chrome: Ctrl+Shift+N, Firefox: Ctrl+Shift+P',
    slideRef: 11,
    category: 'Хамгаалалт',
  },
  {
    id: 'ransomware',
    term: 'Рэнсомвеэр (Дамжуулах вирус)',
    definition: 'Төхөөрөмжийн файлнуудыг шифрлээд, мөнгө (биткойн) шаарддаг хортой програм. Бакап байхгүй бол файл сэргээх боломжгүй.',
    example: 'WannaCry, LockBit зэрэг дэлхийд танигдсан рэнсомвеэр.',
    slideRef: 13,
    category: 'Эрсдэл',
  },
  {
    id: 'haveibeenpwned',
    term: 'haveibeenpwned.com',
    definition: 'Таны имэйл хаяг эсвэл утасны дугаар мэдээлэл алдагдал (data breach) дээр орсон эсэхийг шалгах эрхэм онлайн хэрэгсэл.',
    example: 'Имэйлээ оруулавhaal "pwned" гарвал нууц үгээ солих, 2FA асаах ёстой.',
    slideRef: 16,
    category: 'Хэрэгсэл',
  },
] as const;