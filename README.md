# Кибер Аюулгүй Байдал — 7-8-р ангийн сурагчдад зориулсан викторин вэбсайт

Монгол хэлний, нууцлал хамгаалалттай, статик вэбсайт. Сурагчид кибер аюулгүй байдал, онлайн нууцлал, фишинг, вирус, нууц үг, 2FA, VPN зэргийн талаар тоглоомтой сурна.

## 🚀 Эхлүүлэх

### 1. Клонлох
```bash
git clone <repository-url>
cd digital-security
```

### 2. Хөгжүүлэлтийн сервер асаах

**Node.js (npx serve) ашиглах:**
```bash
npx serve .
```
Эсвэл Python ашиглах:
```bash
python -m http.server 8000
```
Браузерээр `http://localhost:3000` (эсвэл `http://localhost:8000`) нэвтэрнэ.

> **Мั้ง:** `questions.json` файлыг `fetch` ашиглан унших учраас, файл протокол (`file://`) ашиглахаас чуулган **HTTP сервер** ашиглах шаардлагатай.

### 3. Продакшн билд
Билд хийх шаардлагагүй — зөвхөн статик файл (`index.html`, `style.css`, `app.js`, `questions.json`) байгаа мapiаа deployed хийж болно.

---

## 📁 Файлын бүтэц

```
digital-security/
├── index.html          # Үндсэн HTML (бүх view-ууд дотоод)
├── style.css           # Бүх стиль (Mobile-first, CSS custom properties)
├── app.js              # Аппликейшн логик (Router, Quiz engine, localStorage)
├── questions.json      # Асуултын сан (50 асуулт, 7 хэсэг)
├── content/
│   └── slides.md       # Слайдуудын товч танилцуулга (Study mode-оор ашиглагдана)
├── README.md           # Энэ файлы
└── .gitignore
```

---

## ✨ Үндсэн чинш

| Чинш | Товч танилцуулга |
|------|------------------|
| **Нүүр хуудас** | Гарчиг, товч танилцуулга, нэр оруулах талбар, "Эхлэх" товч |
| **Дэшборд** | 6 карт: Сэдэв бүртээ викторин, Хальгас викторин, Сургалт, Хэрэгсэл, Товчоон, Манай эрдэмтэн |
| **Сэдэв бүртээ викторин** | 6 сэдэв, тус бүр 4-8 асуулт. Асуулт/хариулт бүрэн санамсаргүй эрэмбэлэгдэнэ |
| **Хальгас викторин** | Бүх сэдэвтээс 15 асуулт. Үр дүнд сэдэв бүрт "Сайн байна/Дахин давт" |
| **Сургалт (Study mode)** | 16 слайд, 6 сэдэв. Слайд бүрт мөх асуулттай |
| **Хэрэгсэл** | Нууц үгийн хүч шалгагч, нууцлалын чек-лист, геотаг арилгах заавар, haveibeenpwned.com линк |
| **Товчоон** | 12 түлхүүр үг (Фишинг, 2FA, VPN, Малвар, Геотаг, Тракер, Data Broker, Пасфраз, SIM-swap, Инкогнито, Рэнсомвеэр, haveibeenpwned) |
| **Манай эрдэмтэн** | Знагууд (9 төрөл), сэдэвийн үр дүн, статистик |
| **Алдаатай асуултууд л дахинлах** | Викторины дараа "Алдаатай асуултууд л дахинлах" товч дарж зөвхөн алдаатай асуултуудыг дахин шалгах |
| **localStorage хадгалгаа** | Нэр, үр дүн, знагууд, уншсан слайдууд, чек-лист — бүх нь хэрэглэгчийн төхөөрөмж дээр л хадгалагдана |

---

## 🔒 Нууцлал ба Аюулгүй байдал

- **Backend байхгүй** — бүрэн статик
- **Analytics, tracking, cookies байхгүй** — зөвхөн `localStorage`
- **Гадаад скрипт/фонт байхгүй** — зөвхөн Google Fonts (Inter) болон FontAwesome CDN (cached)
- **CSP (Content Security Policy) тохируулах боломжтой** — Netlify/Cloudflare Pages дээр Header нэмэх

---

## ✏️ Асуулт засварлах / нэмэх

`questions.json` файлыг засварлана. JSON форматтайгаар ажиллана.

### Схема (Schema)

```json
{
  "meta": {
    "title": "Викторины гарчиг",
    "description": "Товч тайлбар",
    "language": "mn",
    "version": "1.0",
    "totalQuestions": 50
  },
  "sections": [
    { "id": "section1", "title": "1. Эхлэл", "slides": [1,2,3], "topics": ["Нууцлал", "Хувийн мэдээлэл", "Дижитал мөр"] }
    // ... 6 сэдэв + final
  ],
  "questions": [
    {
      "id": "q1_1",              // Уникаль ID (section_question)
      "section": "section1",    // Хэсэг ID
      "type": "multiple_choice", // multiple_choice | true_false | scenario | multi_select
      "question": "Асуултын текст",
      "options": ["A", "B", "C", "D"], // 4 сонголт (multi_select-д 4-6 байж болно)
      "correct": 1,             // Зөв хариутын индекс (0-based). multi_select-д array: [0,2]
      "explanation": "Тайлбар, слайдын хавсалттай",
      "slideRef": 2             // Холбоотой слайдын дугаар
    }
  ]
}
```

### Асуулт нэмэх жишээ

1. `questions.json` файлыг нээ
2. `"questions"` массивын төгсгөлд шинэ обьект нэм
3. `id`-г уникаль болго (жишээ: `q2_9`)
4. `section`-ийг зөв сонго (`section1` - `section6`, `final`)
5. `type`-г сонго:
   - `multiple_choice` — 4 сонголт, 1 зөв
   - `true_false` — `options` массив шаардлагагүй, `correct`: `true` эсвэл `false`
   - `scenario` — Нөхцөлт асуулт (UI дээр "Нөхцөл" гэж гарна)
   - `multi_select` — Олон зөв хариутай, `correct`: массив (жишээ: `[0, 2]`)
6. `slideRef`-г слайдын дугаараар тохируул (1-16)

### Зөв хариу тохируулах

- `multiple_choice`, `scenario`: `correct` = 0-3 хооронд индекс
- `true_false`: `correct` = `true` эсвэл `false`
- `multi_select`: `correct` = индексийн массив (жишээ: `[0, 2]`)

### Санамсаргүй эрэмбэлэлт

- Асуултууд бүрэн санамсаргүй эрэмбэлэгдэнэ (`shuffleArray`)
- Хариултын сонголтууд (`options`) `multiple_choice`, `scenario`, `multi_select` төрлөр санамсаргүй эрэмбэлэгдэнэ
- `true_false` төрлийн хариу эрэмбэлэгддэггүй

---

## 🎨 Дизайн тохируулах

`style.css` доторх `:root` custom properties-г өөрчилнө:

```css
:root {
  --color-primary: #0d9488;      /* Үндсэн өнгө (Teal) */
  --color-accent: #f97316;       /* Акцент өнгө (Orange) */
  --font-family: 'Inter', ...;   /* Фонт */
  --radius-lg: 16px;             /* Картын radius */
  --shadow-md: ...;              /* сөөм */
}
```

### Presentation-ээс өнгө авах

1. PPTX файлыг нээж, слайдын дээд/доод хэсгийн өнгө кодыг кодолох
2. `--color-primary`, `--color-accent` утгуудыг солих
3. Dark mode дэмждэг (`@media (prefers-color-scheme: dark)`)

---

## 🌐 Deploy хийх (Хүчинээтгүй)

### GitHub Pages
1. Repository → Settings → Pages
2. Source: `Deploy from a branch`
3. Branch: `main` / `root`
4. Save → 1-2 минут хүлээж, URL гарна

### Netlify (Drag & Drop)
1. https://app.netlify.com/drop нэвтэр
2. `digital-security` хавтасыг бүгдийг драг-н-дроп хий
3. Автоматаар `https://random-name.netlify.app` URL өгөгдөнө

### Netlify (Git интеграци)
1. New site from Git → GitHub сонго → Repository сонго
2. Build command: (хоосон) / Output directory: `.` (root)
3. Deploy

### Cloudflare Pages
1. Dashboards → Pages → Create a project
2. Connect to Git → Repository сонго
3. Framework preset: `None`
4. Build command: (хоосон) / Build output directory: `/`
5. Save and Deploy

> **Зөвлөгөө:** Custom domain холболж, HTTPS автоматаар идэвхжүүлэх.

---

## ♿ хандалттай байдал (Accessibility)

- **Semantic HTML**: `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`, `<dialog>`
- **ARIA**: `role`, `aria-label`, `aria-live`, `aria-pressed`, `aria-valuenow`
- **Keyboard**: Tab, Enter, Space, Escape бүрд ажиллана
- **Focus visible**: `:focus-visible` outline бүх интерактив элементэд
- **Contrast**: 4.5:1 гаранти (WCAG AA)
- **Color-only эсэх**: Икон + текст + border ашиглагдсан
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` дэмждэг
- **Lang**: `<html lang="mn">`

---

## 🧪 Тест хийх

1. **Бүх асуултын төрөл**: `multiple_choice`, `true_false`, `scenario`, `multi_select`
2. **Санамсаргүй эрэмбэлэлт**: 3-4 удаа дараа дараа эхлэн шалгана уу
3. **Үр дүн тооцоолох**: Зөв/буруу тоо, хувиаас, "Сайн байна/Дахин давт"
4. **Retry missed**: Алдаатай асуултууд л дахинлах товч
5. **localStorage**: Сервер релоад хийсний дараа нэр, үр дүн, знаг хадгалагдаж байгаа эсэх
6. **Mobile viewport**: Chrome DevTools device toolbar (375px, 768px, 1024px)
7. **Keyboard only**: Mouse-аар хэрэглээгүй тоглох боломжтой эсэх
8. **Network tab**: Гадаад хүсэлт байхгүй (Google Fonts, FontAwesome CDN-ээс гүйцэтгэл)

---

## 📝 Лисэнз

MIT License — чинь чинь ашигла, засварла, тараалаарай.

---

## 🤝 Нэмэлт мэдээлэл

- **Зорилтот хэрэглэгч**: 12-14 насанд сурагчид (7-8-р анги)
- **Хэл**: Монгол (Кирилл)
- **Фонт**: Inter (Google Fonts, полнон Кирилл дэмжлэгтэй)
- **Икон**: FontAwesome 6 (CDN)
- **Хамгаалалт**: localStorage-оос гадна мэдээлэл явуулагддаггүй

**Асуулт, санал байвал:** Issue нээх эсвэл PR илгээх.