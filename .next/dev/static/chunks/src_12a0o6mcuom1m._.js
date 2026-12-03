(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/glossary/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>GlossaryPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useStorage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useDebounce$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useDebounce.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$TermCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/glossary/TermCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$SearchInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/glossary/SearchInput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$CategoryFilter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/glossary/CategoryFilter.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Book$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book.mjs [app-client] (ecmascript) <export default as Book>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
const terms = [
    {
        id: 'phishing',
        term: 'Фишинг (Phishing)',
        definition: 'Хулгай мэйл, СМС, вэбсайт ашиглан нууц үг, картын мэдээлэл, хувийн мэдээлэл гомдлох сай버 халдвар.',
        example: '"Таны данс блоклогдлоо" гэсэн мэйл ирж, нэвтрэх линк дараачвал хакерууд дансандаа нэвтрэнэ.',
        category: 'threats',
        slideRef: 4,
        related: [
            'social_engineering',
            'smishing'
        ]
    },
    {
        id: '2fa',
        term: '2FA / Хоёр факторын баталгаажуулалт (Two-Factor Authentication)',
        definition: 'Нэвтрэхэд нууц үг + дараагийн фактор (SMS код, Authenticator апп, биометрик) шаарддаг аюулгүй байдлын арга.',
        example: 'Google Authenticator апп ашиглан 30 секунд бүр солигдог 6 оронтой код оруулах.',
        category: 'protection',
        slideRef: 12,
        related: [
            'password_manager',
            'passphrase'
        ]
    },
    {
        id: 'vpn',
        term: 'VPN (Virtual Private Network)',
        definition: 'Интернэт хөдөлгөөнөө шифрлэн, IP хаягаа нуух, публик Wi-Fi дээр аюулгүй холболт үүсгэх технологи.',
        example: 'Кафэгийн Wi-Fi-гаар банкны апп руугаа нэвтрэхэд VPN идэвхжүүлэх.',
        category: 'protection',
        slideRef: 14,
        related: [
            'encryption',
            'tracking'
        ]
    },
    {
        id: 'malware',
        term: 'Малвэйр (Malware / Вредоносное ПО)',
        definition: 'Төхөөрөмжийг бооллох, мэдээлэл татгах, зарим үйлдлийг атуулах зориулалттай муу программ (вирус, троян, рэнсомвеэр зэрэг).',
        example: 'Танихгүй нутагтах файл татаж ажлуулсны дараа компьютер аялал жуулчлал, файлнууд шифрлэгдлээ.',
        category: 'threats',
        slideRef: 5,
        related: [
            'ransomware',
            'virus'
        ]
    },
    {
        id: 'geotag',
        term: 'Геотаг (Geotag / EXIF GPS)',
        definition: 'Зурганд нэмэгдсэн GPS координат (гүр°, урт°), камераны мэдээлэл, огноо зэрэг EXIF мета мэдээлэл.',
        example: 'Гэртээ авсан зурагт геотаг байгаагаар хүн бүр таны хаана амьдардаг вэ гэдгийг мэдэх боломжтой.',
        category: 'privacy',
        slideRef: 7,
        related: [
            'exif',
            'metadata'
        ]
    },
    {
        id: 'tracker',
        term: 'Тракер (Tracker)',
        definition: 'Вэбсайт, аппууд таньд хэн байгаа, юу үзсэн, хэрхэн ходиж байгаагbijилдэг жижиг код/кукийн технологи.',
        example: 'Facebook Pixel, Google Analytics зэрэг талбарууд таны бодит нэрийг мэдэхгүй ч замаар дагаж мэднэ.',
        category: 'privacy',
        slideRef: 2,
        related: [
            'cookies',
            'fingerprinting'
        ]
    },
    {
        id: 'data_broker',
        term: 'Мэдээлэл худалдаач (Data Broker)',
        definition: 'Хэрэглэгчийн мэдээлэл (имэйл, утга, замаар, худалдааны түүх) цуглуулж, 3-р таллуудад зардаг/худалдаг компаниуд.',
        example: 'Таны имэйл хаяг яагаад спам мэйл хүлээж байгаа вэ? Мэдээлэл худалдаачдаас ирсэн байж магадгүй.',
        category: 'privacy',
        slideRef: 9,
        related: [
            'tracking',
            'privacy_settings'
        ]
    },
    {
        id: 'passphrase',
        term: 'Пасфрэйз (Passphrase)',
        definition: '3-5 санамсаргүй үгээс бүрдсэн, нарийвчлалтай нь уншигдах, энтропи өндөр нууц үг (Diceware аргаар).',
        example: 'horse-battery-staple-correct — энэ нь 8 тэмдэгттэй нууц үгээс ихэвчлэн хүчтэй.',
        category: 'protection',
        slideRef: 11,
        related: [
            '2fa',
            'password_manager',
            'entropy'
        ]
    },
    {
        id: 'sim_swap',
        term: 'SIM-swap (СИМ солих хулгай)',
        definition: 'Хулгайч утасны компанийн ажилтанд "СИМ карт алдаж байна" гэж өгүүлж, таны дугаарыг өөрийн СИМ руу шилжүүлнэ.',
        example: '2FA код SMS-ээр ирэхэд SIM-swap хийгдэвэл код хулгайчдад очно.',
        category: 'threats',
        slideRef: 13,
        related: [
            '2fa',
            'phishing'
        ]
    },
    {
        id: 'incognito',
        term: 'Инкогнито / Приват горим (Incognito / Private Mode)',
        definition: 'Браузерт түүх, куки, хайлтын мэдээлэл хадгалагдахгүй байх режим. Гэхдээ ISP, ажилтан, вэбсайт тавгүй.',
        example: 'Эрхэм нэвтрэх, нэг удаагийн хайлт хийхэд ашиглагддаг. Гэхдээ VPN-аас өөр аюулгүй байдал өгдөггүй.',
        category: 'privacy',
        slideRef: 3,
        related: [
            'vpn',
            'tracker'
        ]
    },
    {
        id: 'ransomware',
        term: 'Рэнсомвеэр (Ransomware)',
        definition: 'Файлуудыг шифрлэн, сэргээхийн тулд мөнгө (биткойн зэрэг) шаардаг малвар. "Мөнгөн дүрэм" гэж нэрлэдэг.',
        example: 'Байгууллагын бүх файл шифрлэгдсэн, "1000$ биткойн илгээвэл atлах код өгнө" гэсэн мэдэгдэх ирсэн.',
        category: 'threats',
        slideRef: 6,
        related: [
            'malware',
            'backup'
        ]
    },
    {
        id: 'haveibeenpwned',
        term: 'Have I Been Pwned (HIBP)',
        definition: 'Таньд нийтлэгдсэн мэдээлэл (имэйл, нууц үг, утасны дугаар) линклэгдсэн эсэхийг шалгах чинж албан ёсны вэбсайт (haveibeenpwned.com).',
        example: 'Имэйлээ оруулж "pwned" гэсэн үр дүн гарвал: дараагийн нууц үг солих, 2FA идэвхжүүлэх.',
        category: 'tools',
        slideRef: 10,
        related: [
            'password_manager',
            'data_broker'
        ]
    }
];
const categories = [
    {
        id: 'all',
        label: 'Бүгд',
        count: terms.length
    },
    {
        id: 'threats',
        label: 'Аюул / Халдвар',
        count: terms.filter((t)=>t.category === 'threats').length
    },
    {
        id: 'protection',
        label: 'Хамгаалалт',
        count: terms.filter((t)=>t.category === 'protection').length
    },
    {
        id: 'privacy',
        label: 'Нууцлал',
        count: terms.filter((t)=>t.category === 'privacy').length
    },
    {
        id: 'tools',
        label: 'Хэрэгсэл',
        count: terms.filter((t)=>t.category === 'tools').length
    }
];
const categoryColors = {
    threats: 'error',
    protection: 'success',
    privacy: 'info',
    tools: 'warning'
};
function GlossaryPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(60);
    if ($[0] !== "555450d60734660a4ff108af294aac78b0cee5763271bf0aa8c87387401c7c93") {
        for(let $i = 0; $i < 60; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "555450d60734660a4ff108af294aac78b0cee5763271bf0aa8c87387401c7c93";
    }
    const { storage, markTermViewed, isLoaded } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"])();
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = new Set();
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [viewedTerms, setViewedTerms] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const debouncedSearch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useDebounce$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebounce"])(searchQuery, 300);
    let t1;
    let t2;
    if ($[2] !== isLoaded || $[3] !== storage.termsViewed) {
        t1 = ({
            "GlossaryPage[useEffect()]": ()=>{
                if (isLoaded) {
                    setViewedTerms(new Set(storage.termsViewed || []));
                }
            }
        })["GlossaryPage[useEffect()]"];
        t2 = [
            isLoaded,
            storage.termsViewed
        ];
        $[2] = isLoaded;
        $[3] = storage.termsViewed;
        $[4] = t1;
        $[5] = t2;
    } else {
        t1 = $[4];
        t2 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[6] !== markTermViewed || $[7] !== viewedTerms) {
        t3 = ({
            "GlossaryPage[handleTermView]": (termId)=>{
                const newViewed = new Set(viewedTerms);
                newViewed.add(termId);
                setViewedTerms(newViewed);
                markTermViewed(termId);
            }
        })["GlossaryPage[handleTermView]"];
        $[6] = markTermViewed;
        $[7] = viewedTerms;
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    const handleTermView = t3;
    let t10;
    let t11;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    let viewedCount;
    if ($[9] !== debouncedSearch || $[10] !== handleTermView || $[11] !== isLoaded || $[12] !== searchQuery || $[13] !== selectedCategory || $[14] !== viewedTerms) {
        t11 = Symbol.for("react.early_return_sentinel");
        bb0: {
            let t12;
            if ($[24] !== debouncedSearch || $[25] !== selectedCategory) {
                t12 = ({
                    "GlossaryPage[terms.filter()]": (term)=>{
                        const matchesSearch = term.term.toLowerCase().includes(debouncedSearch.toLowerCase()) || term.definition.toLowerCase().includes(debouncedSearch.toLowerCase()) || term.example.toLowerCase().includes(debouncedSearch.toLowerCase());
                        const matchesCategory = selectedCategory === "all" || term.category === selectedCategory;
                        return matchesSearch && matchesCategory;
                    }
                })["GlossaryPage[terms.filter()]"];
                $[24] = debouncedSearch;
                $[25] = selectedCategory;
                $[26] = t12;
            } else {
                t12 = $[26];
            }
            const filteredTerms = terms.filter(t12);
            viewedCount = viewedTerms.size;
            if (!isLoaded) {
                let t13;
                if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
                    t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-h-screen flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"
                        }, void 0, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 232,
                            columnNumber: 80
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 232,
                        columnNumber: 17
                    }, this);
                    $[27] = t13;
                } else {
                    t13 = $[27];
                }
                t11 = t13;
                break bb0;
            }
            t7 = "space-y-5 sm:space-y-8 animate-fade-in";
            let t13;
            if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
                t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Book$3e$__["Book"], {
                                    className: "w-7 h-7 sm:w-8 sm:h-8 text-primary",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/glossary/page.tsx",
                                    lineNumber: 243,
                                    columnNumber: 133
                                }, this),
                                "Толь бичиг"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 243,
                            columnNumber: 20
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-600 dark:text-gray-400 mt-1",
                            children: "12 түлхүүр үг — кибер аюулгүй байдлын зарчмыг ойлгоход тусална"
                        }, void 0, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 243,
                            columnNumber: 222
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 243,
                    columnNumber: 15
                }, this);
                $[28] = t13;
            } else {
                t13 = $[28];
            }
            let t14;
            if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
                t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-4 h-4 text-success",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 250,
                    columnNumber: 15
                }, this);
                $[29] = t14;
            } else {
                t14 = $[29];
            }
            if ($[30] !== viewedCount) {
                t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                    children: [
                        t13,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1",
                                children: [
                                    t14,
                                    "Уншсан: ",
                                    viewedCount,
                                    "/12"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/glossary/page.tsx",
                                lineNumber: 256,
                                columnNumber: 185
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 256,
                            columnNumber: 103
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 256,
                    columnNumber: 14
                }, this);
                $[30] = viewedCount;
                $[31] = t8;
            } else {
                t8 = $[31];
            }
            let t15;
            if ($[32] !== searchQuery) {
                t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$SearchInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchInput"], {
                    value: searchQuery,
                    onChange: setSearchQuery,
                    placeholder: "\u04AE\u0433, \u0442\u043E\u0434\u043E\u0440\u0445\u043E\u0439\u043B\u043E\u043B\u0442, \u0436\u0438\u0448\u044D\u044D \u043D\u044C \u0445\u0430\u0439\u0445...",
                    className: "flex-1"
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 264,
                    columnNumber: 15
                }, this);
                $[32] = searchQuery;
                $[33] = t15;
            } else {
                t15 = $[33];
            }
            let t16;
            if ($[34] !== selectedCategory) {
                t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$CategoryFilter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CategoryFilter"], {
                    categories: categories,
                    selected: selectedCategory,
                    onChange: setSelectedCategory
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 272,
                    columnNumber: 15
                }, this);
                $[34] = selectedCategory;
                $[35] = t16;
            } else {
                t16 = $[35];
            }
            if ($[36] !== t15 || $[37] !== t16) {
                t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                    variant: "outlined",
                    padding: "md",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row gap-4",
                        children: [
                            t15,
                            t16
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 279,
                        columnNumber: 52
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 279,
                    columnNumber: 14
                }, this);
                $[36] = t15;
                $[37] = t16;
                $[38] = t9;
            } else {
                t9 = $[38];
            }
            let t17;
            if ($[39] !== debouncedSearch) {
                t17 = debouncedSearch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "px-2 py-1 bg-primary/10 text-primary rounded-full",
                    children: [
                        '"',
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono",
                            children: debouncedSearch
                        }, void 0, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 288,
                            columnNumber: 103
                        }, this),
                        '" хайлт'
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 288,
                    columnNumber: 34
                }, this);
                $[39] = debouncedSearch;
                $[40] = t17;
            } else {
                t17 = $[40];
            }
            let t18;
            if ($[41] !== selectedCategory) {
                t18 = selectedCategory !== "all" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "px-2 py-1 bg-primary/10 text-primary rounded-full",
                    children: [
                        "Ангилал: ",
                        categories.find({
                            "GlossaryPage[categories.find()]": (c)=>c.id === selectedCategory
                        }["GlossaryPage[categories.find()]"])?.label
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 296,
                    columnNumber: 45
                }, this);
                $[41] = selectedCategory;
                $[42] = t18;
            } else {
                t18 = $[42];
            }
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            filteredTerms.length,
                            " үг олдлоо"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 304,
                        columnNumber: 105
                    }, this),
                    t17,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 304,
                columnNumber: 13
            }, this);
            t4 = "terms-list";
            if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
                t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "terms-list",
                    className: "sr-only",
                    children: "Түлхүүр үгийн жагсаалт"
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 307,
                    columnNumber: 14
                }, this);
                $[43] = t5;
            } else {
                t5 = $[43];
            }
            t6 = filteredTerms.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                children: filteredTerms.map({
                    "GlossaryPage[filteredTerms.map()]": (term_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$glossary$2f$TermCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TermCard"], {
                            term: term_0,
                            isViewed: viewedTerms.has(term_0.id),
                            onView: handleTermView,
                            categoryColor: categoryColors[term_0.category] || "info"
                        }, term_0.id, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 313,
                            columnNumber: 58
                        }, this)
                }["GlossaryPage[filteredTerms.map()]"])
            }, void 0, false, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 312,
                columnNumber: 39
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "lg",
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        className: "w-16 h-16 text-gray-400 mx-auto mb-4",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 314,
                        columnNumber: 120
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2",
                        children: "Үг олдсонгүй"
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 314,
                        columnNumber: 198
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-gray-400",
                        children: "Хайлтын үг эсвэл ангилалыг засаж дахин оролдоно уу."
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 314,
                        columnNumber: 287
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 314,
                columnNumber: 58
            }, this);
        }
        $[9] = debouncedSearch;
        $[10] = handleTermView;
        $[11] = isLoaded;
        $[12] = searchQuery;
        $[13] = selectedCategory;
        $[14] = viewedTerms;
        $[15] = t10;
        $[16] = t11;
        $[17] = t4;
        $[18] = t5;
        $[19] = t6;
        $[20] = t7;
        $[21] = t8;
        $[22] = t9;
        $[23] = viewedCount;
    } else {
        t10 = $[15];
        t11 = $[16];
        t4 = $[17];
        t5 = $[18];
        t6 = $[19];
        t7 = $[20];
        t8 = $[21];
        t9 = $[22];
        viewedCount = $[23];
    }
    if (t11 !== Symbol.for("react.early_return_sentinel")) {
        return t11;
    }
    let t12;
    if ($[44] !== t4 || $[45] !== t5 || $[46] !== t6) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            "aria-labelledby": t4,
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 347,
            columnNumber: 11
        }, this);
        $[44] = t4;
        $[45] = t5;
        $[46] = t6;
        $[47] = t12;
    } else {
        t12 = $[47];
    }
    let t13;
    if ($[48] !== viewedCount) {
        t13 = viewedCount === terms.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "lg",
            className: "bg-success/5 border-success/20 text-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-16 h-16 rounded-full bg-success/10 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                            className: "w-8 h-8 text-success",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/app/glossary/page.tsx",
                            lineNumber: 357,
                            columnNumber: 273
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 357,
                        columnNumber: 186
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-gray-100",
                                children: "Бүх 12 түлхүүр үгийг уншлаа! 🎉"
                            }, void 0, false, {
                                fileName: "[project]/src/app/glossary/page.tsx",
                                lineNumber: 357,
                                columnNumber: 351
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-600 dark:text-gray-400 mt-1",
                                children: "Та кибер аюулгүй байдлын гол зарчмуудыг бүгдийг нь ойлголоо."
                            }, void 0, false, {
                                fileName: "[project]/src/app/glossary/page.tsx",
                                lineNumber: 357,
                                columnNumber: 454
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 357,
                        columnNumber: 346
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 357,
                columnNumber: 136
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 357,
            columnNumber: 43
        }, this);
        $[48] = viewedCount;
        $[49] = t13;
    } else {
        t13 = $[49];
    }
    let t14;
    if ($[50] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-medium text-gray-900 dark:text-gray-100 mb-3",
            children: "Ангилалын өнгө код:"
        }, void 0, false, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 365,
            columnNumber: 11
        }, this);
        $[50] = t14;
    } else {
        t14 = $[50];
    }
    let t15;
    if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "md",
            className: "bg-gray-50 dark:bg-gray-800/50",
            children: [
                t14,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-4 text-sm",
                    children: Object.entries(categoryColors).map(_GlossaryPageAnonymous)
                }, void 0, false, {
                    fileName: "[project]/src/app/glossary/page.tsx",
                    lineNumber: 372,
                    columnNumber: 97
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 372,
            columnNumber: 11
        }, this);
        $[51] = t15;
    } else {
        t15 = $[51];
    }
    let t16;
    if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                        className: "w-4 h-4 text-primary",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/glossary/page.tsx",
                        lineNumber: 379,
                        columnNumber: 225
                    }, this),
                    "Уншсан үгийн жагсаалт зөвхөн таны төхөөрөмж дээр хадгалагдана (localStorage)."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 379,
                columnNumber: 118
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 379,
            columnNumber: 11
        }, this);
        $[52] = t16;
    } else {
        t16 = $[52];
    }
    let t17;
    if ($[53] !== t10 || $[54] !== t12 || $[55] !== t13 || $[56] !== t7 || $[57] !== t8 || $[58] !== t9) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            children: [
                t8,
                t9,
                t10,
                t12,
                t13,
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/glossary/page.tsx",
            lineNumber: 386,
            columnNumber: 11
        }, this);
        $[53] = t10;
        $[54] = t12;
        $[55] = t13;
        $[56] = t7;
        $[57] = t8;
        $[58] = t9;
        $[59] = t17;
    } else {
        t17 = $[59];
    }
    return t17;
}
_s(GlossaryPage, "x8zv3c9xH6gMxfjpGMmoI7/EuuM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useDebounce$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebounce"]
    ];
});
_c = GlossaryPage;
function _GlossaryPageAnonymous(t0) {
    const [cat, color] = t0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "flex items-center gap-1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                variant: color,
                size: "sm",
                children: "●"
            }, void 0, false, {
                fileName: "[project]/src/app/glossary/page.tsx",
                lineNumber: 401,
                columnNumber: 64
            }, this),
            categories.find({
                "GlossaryPage[(anonymous)() > categories.find()]": (c_0)=>c_0.id === cat
            }["GlossaryPage[(anonymous)() > categories.find()]"])?.label
        ]
    }, cat, true, {
        fileName: "[project]/src/app/glossary/page.tsx",
        lineNumber: 401,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "GlossaryPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/glossary/CategoryFilter.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CategoryFilter",
    ()=>CategoryFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.mjs [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
'use client';
;
;
;
function CategoryFilter(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "1f0bc69c0a367f7c01063316c934057d928a3a53245efd09004f5264f6677991") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1f0bc69c0a367f7c01063316c934057d928a3a53245efd09004f5264f6677991";
    }
    const { categories, selected, onChange } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hidden sm:inline-flex",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
                    lineNumber: 31,
                    columnNumber: 117
                }, this),
                "Ангилал:"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
            lineNumber: 31,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== categories || $[3] !== onChange || $[4] !== selected) {
        let t3;
        if ($[6] !== onChange || $[7] !== selected) {
            t3 = ({
                "CategoryFilter[categories.map()]": (category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "CategoryFilter[categories.map() > <button>.onClick]": ()=>onChange(category.id)
                        }["CategoryFilter[categories.map() > <button>.onClick]"],
                        className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${selected === category.id ? "bg-primary text-white shadow-sm" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`,
                        "aria-pressed": selected === category.id,
                        children: [
                            category.label,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `px-1.5 py-0.5 text-xs rounded-full ${selected === category.id ? "bg-white/20" : "bg-gray-200 dark:bg-gray-700"}`,
                                children: category.count
                            }, void 0, false, {
                                fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
                                lineNumber: 43,
                                columnNumber: 394
                            }, this)
                        ]
                    }, category.id, true, {
                        fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
                        lineNumber: 41,
                        columnNumber: 57
                    }, this)
            })["CategoryFilter[categories.map()]"];
            $[6] = onChange;
            $[7] = selected;
            $[8] = t3;
        } else {
            t3 = $[8];
        }
        t2 = categories.map(t3);
        $[2] = categories;
        $[3] = onChange;
        $[4] = selected;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[9] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap gap-2",
            role: "group",
            "aria-label": "\u0410\u043D\u0433\u0438\u043B\u0430\u043B \u0441\u043E\u043D\u0433\u043E\u0445",
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[9] = t2;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    let t4;
    if ($[11] !== onChange || $[12] !== selected) {
        t4 = selected !== "all" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "CategoryFilter[<button>.onClick]": ()=>onChange("all")
            }["CategoryFilter[<button>.onClick]"],
            className: "p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors",
            "aria-label": "\u0411\u04AF\u0445 \u0430\u043D\u0433\u0438\u043B\u0430\u043B \u0445\u0430\u0440\u0443\u0443\u043B\u0430\u0445",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-4 h-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
                lineNumber: 71,
                columnNumber: 303
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
            lineNumber: 69,
            columnNumber: 32
        }, this);
        $[11] = onChange;
        $[12] = selected;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    let t5;
    if ($[14] !== t3 || $[15] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                t1,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/CategoryFilter.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[14] = t3;
        $[15] = t4;
        $[16] = t5;
    } else {
        t5 = $[16];
    }
    return t5;
}
_c = CategoryFilter;
var _c;
__turbopack_context__.k.register(_c, "CategoryFilter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/glossary/SearchInput.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchInput",
    ()=>SearchInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Input.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function SearchInput(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "54dbabee53eba7aa81c885ade0cf7bec57cf22c8399aafe0df5d052e6b93285c") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "54dbabee53eba7aa81c885ade0cf7bec57cf22c8399aafe0df5d052e6b93285c";
    }
    const { value, onChange, placeholder: t1, className: t2 } = t0;
    const placeholder = t1 === undefined ? "\u0425\u0430\u0439\u0445..." : t1;
    const className = t2 === undefined ? "" : t2;
    const t3 = `relative ${className}`;
    let t4;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
            className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/SearchInput.tsx",
            lineNumber: 31,
            columnNumber: 10
        }, this);
        $[1] = t4;
    } else {
        t4 = $[1];
    }
    let t5;
    if ($[2] !== onChange) {
        t5 = ({
            "SearchInput[<Input>.onChange]": (e)=>onChange(e.target.value)
        })["SearchInput[<Input>.onChange]"];
        $[2] = onChange;
        $[3] = t5;
    } else {
        t5 = $[3];
    }
    let t6;
    if ($[4] !== placeholder || $[5] !== t5 || $[6] !== value) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
            type: "search",
            value: value,
            onChange: t5,
            placeholder: placeholder,
            className: "pl-10 pr-10",
            "aria-label": "\u0422\u04AF\u043B\u0445\u04AF\u04AF\u0440 \u04AF\u0433 \u0445\u0430\u0439\u0445"
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/SearchInput.tsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[4] = placeholder;
        $[5] = t5;
        $[6] = value;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== onChange || $[9] !== value) {
        t7 = value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: {
                "SearchInput[<button>.onClick]": ()=>onChange("")
            }["SearchInput[<button>.onClick]"],
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300",
            "aria-label": "\u0425\u0430\u0439\u043B\u0442\u044B\u0433 \u0430\u0440\u0438\u043B\u0433\u0430\u0445",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-5 h-5",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/glossary/SearchInput.tsx",
                lineNumber: 60,
                columnNumber: 255
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/SearchInput.tsx",
            lineNumber: 58,
            columnNumber: 19
        }, this);
        $[8] = onChange;
        $[9] = value;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t3 || $[12] !== t6 || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/SearchInput.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[11] = t3;
        $[12] = t6;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    return t8;
}
_c = SearchInput;
var _c;
__turbopack_context__.k.register(_c, "SearchInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/glossary/TermCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TermCard",
    ()=>TermCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.mjs [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
function TermCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(40);
    if ($[0] !== "c54a6afc2a2046e938cfd8a1d7728d9bb020ddd6f256dda8b0d6ed597096d41f") {
        for(let $i = 0; $i < 40; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c54a6afc2a2046e938cfd8a1d7728d9bb020ddd6f256dda8b0d6ed597096d41f";
    }
    const { term, isViewed, onView, categoryColor } = t0;
    const t1 = isViewed ? "elevated" : "outlined";
    const t2 = `transition-all h-full ${isViewed ? "border-success/30 bg-success/5" : "hover:border-primary/50"}`;
    let t3;
    if ($[1] !== onView || $[2] !== term.id) {
        t3 = ({
            "TermCard[<Card>.onClick]": ()=>onView(term.id)
        })["TermCard[<Card>.onClick]"];
        $[1] = onView;
        $[2] = term.id;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] !== term.term) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "font-semibold text-gray-900 dark:text-gray-100 mb-1",
            children: term.term
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 51,
            columnNumber: 10
        }, this);
        $[4] = term.term;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    const t5 = categoryColor;
    let t6;
    if ($[6] !== t5 || $[7] !== term.category) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: t5,
            size: "sm",
            children: term.category
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 60,
            columnNumber: 10
        }, this);
        $[6] = t5;
        $[7] = term.category;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== term.slideRef) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-gray-500 dark:text-gray-400",
            children: [
                "Слайд #",
                term.slideRef
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[9] = term.slideRef;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t6 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[11] = t6;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t4 || $[15] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 min-w-0",
            children: [
                t4,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 86,
            columnNumber: 10
        }, this);
        $[14] = t4;
        $[15] = t8;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== isViewed) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${\n            isViewed\n              ? 'bg-success/10 text-success'\n              : 'bg-gray-100 dark:bg-gray-800 text-gray-400'\n          }",
            children: isViewed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "w-4 h-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/glossary/TermCard.tsx",
                lineNumber: 95,
                columnNumber: 256
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                className: "w-4 h-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/glossary/TermCard.tsx",
                lineNumber: 95,
                columnNumber: 313
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 95,
            columnNumber: 11
        }, this);
        $[17] = isViewed;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== t10 || $[20] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between gap-3",
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[19] = t10;
        $[20] = t9;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== term.definition) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-700 dark:text-gray-300 leading-relaxed",
            children: term.definition
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[22] = term.definition;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs font-medium text-gray-500 dark:text-gray-400 mb-1",
            children: "Жишээ:"
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[24] = t13;
    } else {
        t13 = $[24];
    }
    let t14;
    if ($[25] !== term.example) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-gray-700 dark:text-gray-300 italic",
                    children: term.example
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/TermCard.tsx",
                    lineNumber: 127,
                    columnNumber: 123
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        $[25] = term.example;
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    let t15;
    if ($[27] !== term.related) {
        t15 = term.related.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-2 border-t border-gray-200 dark:border-gray-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-medium text-gray-500 dark:text-gray-400 mb-2",
                    children: "Холбоотой үгс:"
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/TermCard.tsx",
                    lineNumber: 135,
                    columnNumber: 106
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-1",
                    children: term.related.map(_TermCardTermRelatedMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/TermCard.tsx",
                    lineNumber: 135,
                    columnNumber: 197
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 135,
            columnNumber: 38
        }, this);
        $[27] = term.related;
        $[28] = t15;
    } else {
        t15 = $[28];
    }
    let t16;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between pt-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs text-gray-500 dark:text-gray-400",
                    children: "Товч дарж дэлгэрэнгүй үзнэ үү"
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/TermCard.tsx",
                    lineNumber: 143,
                    columnNumber: 67
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    className: "w-4 h-4 text-gray-400",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/glossary/TermCard.tsx",
                    lineNumber: 143,
                    columnNumber: 162
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 143,
            columnNumber: 11
        }, this);
        $[29] = t16;
    } else {
        t16 = $[29];
    }
    let t17;
    if ($[30] !== t11 || $[31] !== t12 || $[32] !== t14 || $[33] !== t15) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "space-y-4",
            children: [
                t11,
                t12,
                t14,
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 150,
            columnNumber: 11
        }, this);
        $[30] = t11;
        $[31] = t12;
        $[32] = t14;
        $[33] = t15;
        $[34] = t17;
    } else {
        t17 = $[34];
    }
    let t18;
    if ($[35] !== t1 || $[36] !== t17 || $[37] !== t2 || $[38] !== t3) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: t1,
            padding: "md",
            className: t2,
            onClick: t3,
            children: t17
        }, void 0, false, {
            fileName: "[project]/src/components/glossary/TermCard.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[35] = t1;
        $[36] = t17;
        $[37] = t2;
        $[38] = t3;
        $[39] = t18;
    } else {
        t18 = $[39];
    }
    return t18;
}
_c = TermCard;
function _TermCardTermRelatedMap(relatedId) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full cursor-pointer hover:bg-primary/20",
        children: relatedId
    }, relatedId, false, {
        fileName: "[project]/src/components/glossary/TermCard.tsx",
        lineNumber: 173,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "TermCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "BadgeCard",
    ()=>BadgeCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
'use client';
;
;
const variants = {
    default: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    error: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    primary: 'bg-primary-light text-primary dark:bg-primary/20 dark:text-primary',
    accent: 'bg-accent-light text-accent dark:bg-accent/20 dark:text-accent',
    earned: 'bg-primary-light text-primary dark:bg-primary/20 dark:text-primary',
    locked: 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500'
};
const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base'
};
function Badge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "9200437d9d044fd620771fe423760dbc3dc3239ee22100e49b0ef380c5b20a92") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9200437d9d044fd620771fe423760dbc3dc3239ee22100e49b0ef380c5b20a92";
    }
    const { children, variant: t1, size: t2, icon, className: t3 } = t0;
    const variant = t1 === undefined ? "default" : t1;
    const size = t2 === undefined ? "md" : t2;
    const className = t3 === undefined ? "" : t3;
    const t4 = `inline-flex items-center gap-1.5 font-medium rounded-full ${variants[variant]} ${sizes[size]} ${className}`;
    let t5;
    if ($[1] !== children || $[2] !== icon || $[3] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t4,
            children: [
                icon,
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[1] = children;
        $[2] = icon;
        $[3] = t4;
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    return t5;
}
_c = Badge;
function BadgeCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(33);
    if ($[0] !== "9200437d9d044fd620771fe423760dbc3dc3239ee22100e49b0ef380c5b20a92") {
        for(let $i = 0; $i < 33; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9200437d9d044fd620771fe423760dbc3dc3239ee22100e49b0ef380c5b20a92";
    }
    const { badge, size: t1, onClick, className: t2 } = t0;
    const size = t1 === undefined ? "md" : t1;
    const className = t2 === undefined ? "" : t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {
            sm: "p-3",
            md: "p-5",
            lg: "p-6"
        };
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    const sizes = t3;
    let t4;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            sm: "text-2xl",
            md: "text-4xl",
            lg: "text-5xl"
        };
        $[2] = t4;
    } else {
        t4 = $[2];
    }
    const iconSizes = t4;
    let t5;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            sm: "text-sm",
            md: "text-base",
            lg: "text-lg"
        };
        $[3] = t5;
    } else {
        t5 = $[3];
    }
    const textSizes = t5;
    const t6 = `relative rounded-xl transition-all ${badge.earned ? "bg-white dark:bg-gray-800 shadow-card border-2 border-primary-light dark:border-primary/30" : "bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-200 dark:border-gray-700 opacity-60 grayscale"} ${sizes[size]} ${onClick ? "cursor-pointer hover:shadow-card-hover" : ""} ${className}`;
    const t7 = onClick ? "button" : undefined;
    const t8 = onClick ? 0 : undefined;
    let t9;
    if ($[4] !== onClick) {
        t9 = onClick ? (e)=>{
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
            }
        } : undefined;
        $[4] = onClick;
        $[5] = t9;
    } else {
        t9 = $[5];
    }
    const t10 = `block ${iconSizes[size]} mb-2`;
    let t11;
    if ($[6] !== badge.icon || $[7] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t10,
            "aria-hidden": "true",
            children: badge.icon
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[6] = badge.icon;
        $[7] = t10;
        $[8] = t11;
    } else {
        t11 = $[8];
    }
    const t12 = `font-semibold ${textSizes[size]} text-gray-900 dark:text-gray-100 mb-1`;
    let t13;
    if ($[9] !== badge.name || $[10] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: t12,
            children: badge.name
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[9] = badge.name;
        $[10] = t12;
        $[11] = t13;
    } else {
        t13 = $[11];
    }
    const t14 = `text-gray-600 dark:text-gray-400 ${textSizes[size]}`;
    let t15;
    if ($[12] !== badge.description || $[13] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t14,
            children: badge.description
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 164,
            columnNumber: 11
        }, this);
        $[12] = badge.description;
        $[13] = t14;
        $[14] = t15;
    } else {
        t15 = $[14];
    }
    let t16;
    if ($[15] !== t11 || $[16] !== t13 || $[17] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                t11,
                t13,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[15] = t11;
        $[16] = t13;
        $[17] = t15;
        $[18] = t16;
    } else {
        t16 = $[18];
    }
    let t17;
    if ($[19] !== badge.earned) {
        t17 = !badge.earned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex items-center justify-center rounded-xl bg-black/10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs font-medium text-gray-500 dark:text-gray-400 px-2 py-1 bg-white/80 dark:bg-gray-800/80 rounded-full",
                children: "Болоогүй"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Badge.tsx",
                lineNumber: 183,
                columnNumber: 118
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 183,
            columnNumber: 28
        }, this);
        $[19] = badge.earned;
        $[20] = t17;
    } else {
        t17 = $[20];
    }
    let t18;
    if ($[21] !== badge.earned || $[22] !== badge.earnedAt) {
        t18 = badge.earned && badge.earnedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-2 right-2 text-xs text-gray-400 dark:text-gray-500",
            children: new Date(badge.earnedAt).toLocaleDateString("mn-MN")
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 191,
            columnNumber: 45
        }, this);
        $[21] = badge.earned;
        $[22] = badge.earnedAt;
        $[23] = t18;
    } else {
        t18 = $[23];
    }
    let t19;
    if ($[24] !== onClick || $[25] !== t16 || $[26] !== t17 || $[27] !== t18 || $[28] !== t6 || $[29] !== t7 || $[30] !== t8 || $[31] !== t9) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            onClick: onClick,
            role: t7,
            tabIndex: t8,
            onKeyDown: t9,
            children: [
                t16,
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Badge.tsx",
            lineNumber: 200,
            columnNumber: 11
        }, this);
        $[24] = onClick;
        $[25] = t16;
        $[26] = t17;
        $[27] = t18;
        $[28] = t6;
        $[29] = t7;
        $[30] = t8;
        $[31] = t9;
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    return t19;
}
_c1 = BadgeCard;
var _c, _c1;
__turbopack_context__.k.register(_c, "Badge");
__turbopack_context__.k.register(_c1, "BadgeCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Card.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
'use client';
;
;
;
const Card = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== t0) {
        ({ children, variant: t1, padding: t2, hover: t3, className: t4, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
    }
    const variant = t1 === undefined ? "default" : t1;
    const padding = t2 === undefined ? "md" : t2;
    const hover = t3 === undefined ? false : t3;
    const className = t4 === undefined ? "" : t4;
    let t5;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            default: "bg-white dark:bg-gray-800 shadow-card",
            outlined: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700",
            elevated: "bg-white dark:bg-gray-800 shadow-card-hover"
        };
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    const variants = t5;
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            none: "",
            sm: "p-3 sm:p-4",
            md: "p-4 sm:p-6",
            lg: "p-5 sm:p-8"
        };
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    const paddings = t6;
    const hoverStyles = hover ? "transition-shadow hover:shadow-card-hover cursor-pointer" : "";
    const t7 = `rounded-xl ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`;
    let t8;
    if ($[10] !== children || $[11] !== props || $[12] !== ref || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: t7,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 81,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[10] = children;
        $[11] = props;
        $[12] = ref;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    return t8;
});
_c1 = Card;
Card.displayName = 'Card';
const CardHeader = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ children, className: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
    }
    const className = t1 === undefined ? "" : t1;
    const t2 = `mb-4 ${className}`;
    let t3;
    if ($[5] !== children || $[6] !== props || $[7] !== ref || $[8] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: t2,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 124,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[5] = children;
        $[6] = props;
        $[7] = ref;
        $[8] = t2;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
});
_c3 = CardHeader;
CardHeader.displayName = 'CardHeader';
const CardTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ children, className: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
    }
    const className = t1 === undefined ? "" : t1;
    const t2 = `text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100 ${className}`;
    let t3;
    if ($[5] !== children || $[6] !== props || $[7] !== ref || $[8] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            ref: ref,
            className: t2,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 167,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[5] = children;
        $[6] = props;
        $[7] = ref;
        $[8] = t2;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
});
_c5 = CardTitle;
CardTitle.displayName = 'CardTitle';
const CardDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c6 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ children, className: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
    }
    const className = t1 === undefined ? "" : t1;
    const t2 = `text-gray-600 dark:text-gray-400 mt-1 ${className}`;
    let t3;
    if ($[5] !== children || $[6] !== props || $[7] !== ref || $[8] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            ref: ref,
            className: t2,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 210,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[5] = children;
        $[6] = props;
        $[7] = ref;
        $[8] = t2;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
});
_c7 = CardDescription;
CardDescription.displayName = 'CardDescription';
const CardContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c8 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ children, className: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
    }
    const className = t1 === undefined ? "" : t1;
    let t2;
    if ($[5] !== children || $[6] !== className || $[7] !== props || $[8] !== ref) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: className,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 252,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[5] = children;
        $[6] = className;
        $[7] = props;
        $[8] = ref;
        $[9] = t2;
    } else {
        t2 = $[9];
    }
    return t2;
});
_c9 = CardContent;
CardContent.displayName = 'CardContent';
const CardFooter = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c10 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d98189e5e2d69773f5a15b92a31dd93bb4a475e278aec8d9397f7e0f564c1e58";
    }
    let children;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ children, className: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
    }
    const className = t1 === undefined ? "" : t1;
    const t2 = `mt-4 flex items-center gap-3 ${className}`;
    let t3;
    if ($[5] !== children || $[6] !== props || $[7] !== ref || $[8] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: t2,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Card.tsx",
            lineNumber: 295,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[5] = children;
        $[6] = props;
        $[7] = ref;
        $[8] = t2;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
});
_c11 = CardFooter;
CardFooter.displayName = 'CardFooter';
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "Card$forwardRef");
__turbopack_context__.k.register(_c1, "Card");
__turbopack_context__.k.register(_c2, "CardHeader$forwardRef");
__turbopack_context__.k.register(_c3, "CardHeader");
__turbopack_context__.k.register(_c4, "CardTitle$forwardRef");
__turbopack_context__.k.register(_c5, "CardTitle");
__turbopack_context__.k.register(_c6, "CardDescription$forwardRef");
__turbopack_context__.k.register(_c7, "CardDescription");
__turbopack_context__.k.register(_c8, "CardContent$forwardRef");
__turbopack_context__.k.register(_c9, "CardContent");
__turbopack_context__.k.register(_c10, "CardFooter$forwardRef");
__turbopack_context__.k.register(_c11, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Input.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Input",
    ()=>Input,
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
'use client';
;
;
;
const Input = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(45);
    if ($[0] !== "3ad6472dbf35aab70e3e505f1987682955bd9459336be9a297d56a429cd3bdc5") {
        for(let $i = 0; $i < 45; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3ad6472dbf35aab70e3e505f1987682955bd9459336be9a297d56a429cd3bdc5";
    }
    let error;
    let helperText;
    let id;
    let label;
    let leftIcon;
    let props;
    let rightIcon;
    let t1;
    let t2;
    if ($[1] !== t0) {
        ({ label, error, helperText, leftIcon, rightIcon, fullWidth: t1, className: t2, id, ...props } = t0);
        $[1] = t0;
        $[2] = error;
        $[3] = helperText;
        $[4] = id;
        $[5] = label;
        $[6] = leftIcon;
        $[7] = props;
        $[8] = rightIcon;
        $[9] = t1;
        $[10] = t2;
    } else {
        error = $[2];
        helperText = $[3];
        id = $[4];
        label = $[5];
        leftIcon = $[6];
        props = $[7];
        rightIcon = $[8];
        t1 = $[9];
        t2 = $[10];
    }
    const fullWidth = t1 === undefined ? true : t1;
    const className = t2 === undefined ? "" : t2;
    let t3;
    if ($[11] !== id || $[12] !== label) {
        t3 = id || label?.toLowerCase().replace(/\s+/g, "-");
        $[11] = id;
        $[12] = label;
        $[13] = t3;
    } else {
        t3 = $[13];
    }
    const inputId = t3;
    const t4 = `${fullWidth ? "w-full" : ""}`;
    let t5;
    if ($[14] !== inputId || $[15] !== label) {
        t5 = label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: inputId,
            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 78,
            columnNumber: 19
        }, ("TURBOPACK compile-time value", void 0));
        $[14] = inputId;
        $[15] = label;
        $[16] = t5;
    } else {
        t5 = $[16];
    }
    let t6;
    if ($[17] !== leftIcon) {
        t6 = leftIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400",
            children: leftIcon
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 87,
            columnNumber: 22
        }, ("TURBOPACK compile-time value", void 0));
        $[17] = leftIcon;
        $[18] = t6;
    } else {
        t6 = $[18];
    }
    const t7 = `w-full rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${leftIcon ? "pl-10" : "pl-4"} ${rightIcon ? "pr-10" : "pr-4"} py-3 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 ${error ? "border-error focus:ring-error" : "border-gray-300 dark:border-gray-600"} ${className}`;
    const t8 = error ? "true" : "false";
    const t9 = error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined;
    let t10;
    if ($[19] !== inputId || $[20] !== props || $[21] !== ref || $[22] !== t7 || $[23] !== t8 || $[24] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            ref: ref,
            id: inputId,
            className: t7,
            "aria-invalid": t8,
            "aria-describedby": t9,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 98,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[19] = inputId;
        $[20] = props;
        $[21] = ref;
        $[22] = t7;
        $[23] = t8;
        $[24] = t9;
        $[25] = t10;
    } else {
        t10 = $[25];
    }
    let t11;
    if ($[26] !== rightIcon) {
        t11 = rightIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400",
            children: rightIcon
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 111,
            columnNumber: 24
        }, ("TURBOPACK compile-time value", void 0));
        $[26] = rightIcon;
        $[27] = t11;
    } else {
        t11 = $[27];
    }
    let t12;
    if ($[28] !== t10 || $[29] !== t11 || $[30] !== t6) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            children: [
                t6,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 119,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[28] = t10;
        $[29] = t11;
        $[30] = t6;
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    let t13;
    if ($[32] !== error || $[33] !== inputId) {
        t13 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            id: `${inputId}-error`,
            className: "mt-1.5 text-sm text-error",
            role: "alert",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 129,
            columnNumber: 20
        }, ("TURBOPACK compile-time value", void 0));
        $[32] = error;
        $[33] = inputId;
        $[34] = t13;
    } else {
        t13 = $[34];
    }
    let t14;
    if ($[35] !== error || $[36] !== helperText || $[37] !== inputId) {
        t14 = helperText && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            id: `${inputId}-helper`,
            className: "mt-1.5 text-sm text-gray-500 dark:text-gray-400",
            children: helperText
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 138,
            columnNumber: 35
        }, ("TURBOPACK compile-time value", void 0));
        $[35] = error;
        $[36] = helperText;
        $[37] = inputId;
        $[38] = t14;
    } else {
        t14 = $[38];
    }
    let t15;
    if ($[39] !== t12 || $[40] !== t13 || $[41] !== t14 || $[42] !== t4 || $[43] !== t5) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            children: [
                t5,
                t12,
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 148,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[39] = t12;
        $[40] = t13;
        $[41] = t14;
        $[42] = t4;
        $[43] = t5;
        $[44] = t15;
    } else {
        t15 = $[44];
    }
    return t15;
});
_c1 = Input;
Input.displayName = 'Input';
const Textarea = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(35);
    if ($[0] !== "3ad6472dbf35aab70e3e505f1987682955bd9459336be9a297d56a429cd3bdc5") {
        for(let $i = 0; $i < 35; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3ad6472dbf35aab70e3e505f1987682955bd9459336be9a297d56a429cd3bdc5";
    }
    let error;
    let helperText;
    let id;
    let label;
    let props;
    let t1;
    let t2;
    if ($[1] !== t0) {
        ({ label, error, helperText, fullWidth: t1, className: t2, id, ...props } = t0);
        $[1] = t0;
        $[2] = error;
        $[3] = helperText;
        $[4] = id;
        $[5] = label;
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        error = $[2];
        helperText = $[3];
        id = $[4];
        label = $[5];
        props = $[6];
        t1 = $[7];
        t2 = $[8];
    }
    const fullWidth = t1 === undefined ? true : t1;
    const className = t2 === undefined ? "" : t2;
    let t3;
    if ($[9] !== id || $[10] !== label) {
        t3 = id || label?.toLowerCase().replace(/\s+/g, "-");
        $[9] = id;
        $[10] = label;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    const textareaId = t3;
    const t4 = `${fullWidth ? "w-full" : ""}`;
    let t5;
    if ($[12] !== label || $[13] !== textareaId) {
        t5 = label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: textareaId,
            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 224,
            columnNumber: 19
        }, ("TURBOPACK compile-time value", void 0));
        $[12] = label;
        $[13] = textareaId;
        $[14] = t5;
    } else {
        t5 = $[14];
    }
    const t6 = `w-full rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent p-4 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 resize-y min-h-[100px] ${error ? "border-error focus:ring-error" : "border-gray-300 dark:border-gray-600"} ${className}`;
    const t7 = error ? "true" : "false";
    const t8 = error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined;
    let t9;
    if ($[15] !== props || $[16] !== ref || $[17] !== t6 || $[18] !== t7 || $[19] !== t8 || $[20] !== textareaId) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
            ref: ref,
            id: textareaId,
            className: t6,
            "aria-invalid": t7,
            "aria-describedby": t8,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 236,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[15] = props;
        $[16] = ref;
        $[17] = t6;
        $[18] = t7;
        $[19] = t8;
        $[20] = textareaId;
        $[21] = t9;
    } else {
        t9 = $[21];
    }
    let t10;
    if ($[22] !== error || $[23] !== textareaId) {
        t10 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            id: `${textareaId}-error`,
            className: "mt-1.5 text-sm text-error",
            role: "alert",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 249,
            columnNumber: 20
        }, ("TURBOPACK compile-time value", void 0));
        $[22] = error;
        $[23] = textareaId;
        $[24] = t10;
    } else {
        t10 = $[24];
    }
    let t11;
    if ($[25] !== error || $[26] !== helperText || $[27] !== textareaId) {
        t11 = helperText && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            id: `${textareaId}-helper`,
            className: "mt-1.5 text-sm text-gray-500 dark:text-gray-400",
            children: helperText
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 258,
            columnNumber: 35
        }, ("TURBOPACK compile-time value", void 0));
        $[25] = error;
        $[26] = helperText;
        $[27] = textareaId;
        $[28] = t11;
    } else {
        t11 = $[28];
    }
    let t12;
    if ($[29] !== t10 || $[30] !== t11 || $[31] !== t4 || $[32] !== t5 || $[33] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            children: [
                t5,
                t9,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Input.tsx",
            lineNumber: 268,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[29] = t10;
        $[30] = t11;
        $[31] = t4;
        $[32] = t5;
        $[33] = t9;
        $[34] = t12;
    } else {
        t12 = $[34];
    }
    return t12;
});
_c3 = Textarea;
Textarea.displayName = 'Textarea';
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Input$forwardRef");
__turbopack_context__.k.register(_c1, "Input");
__turbopack_context__.k.register(_c2, "Textarea$forwardRef");
__turbopack_context__.k.register(_c3, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/hooks/useDebounce.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useDebounce",
    ()=>useDebounce,
    "useDebouncedCallback",
    ()=>useDebouncedCallback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
// Debounce hook for search inputs
'use client';
;
;
function useDebounce(value, delay) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "1a2703915c9f972ba36c1ed32c19efb89498d6c2b17933b6aeec934cf310db95") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1a2703915c9f972ba36c1ed32c19efb89498d6c2b17933b6aeec934cf310db95";
    }
    const [debouncedValue, setDebouncedValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(value);
    let t0;
    let t1;
    if ($[1] !== delay || $[2] !== value) {
        t0 = ({
            "useDebounce[useEffect()]": ()=>{
                const handler = setTimeout({
                    "useDebounce[useEffect() > setTimeout()]": ()=>{
                        setDebouncedValue(value);
                    }
                }["useDebounce[useEffect() > setTimeout()]"], delay);
                return ()=>{
                    clearTimeout(handler);
                };
            }
        })["useDebounce[useEffect()]"];
        t1 = [
            value,
            delay
        ];
        $[1] = delay;
        $[2] = value;
        $[3] = t0;
        $[4] = t1;
    } else {
        t0 = $[3];
        t1 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    return debouncedValue;
}
_s(useDebounce, "KDuPAtDOgxm8PU6legVJOb3oOmA=");
function useDebouncedCallback(callback, delay) {
    _s1();
    const [timeoutId, setTimeoutId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const debouncedCallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDebouncedCallback.useCallback[debouncedCallback]": (...args)=>{
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
            const newTimeoutId = setTimeout({
                "useDebouncedCallback.useCallback[debouncedCallback].newTimeoutId": ()=>{
                    callback(...args);
                }
            }["useDebouncedCallback.useCallback[debouncedCallback].newTimeoutId"], delay);
            setTimeoutId(newTimeoutId);
        }
    }["useDebouncedCallback.useCallback[debouncedCallback]"], [
        callback,
        delay,
        timeoutId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDebouncedCallback.useEffect": ()=>{
            return ({
                "useDebouncedCallback.useEffect": ()=>{
                    if (timeoutId) {
                        clearTimeout(timeoutId);
                    }
                }
            })["useDebouncedCallback.useEffect"];
        }
    }["useDebouncedCallback.useEffect"], [
        timeoutId
    ]);
    return debouncedCallback;
}
_s1(useDebouncedCallback, "L/apsnmeLjfaIaJmxwATDrli+20=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_12a0o6mcuom1m._.js.map