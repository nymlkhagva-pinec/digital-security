(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/study/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StudyPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useStorage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SectionAccordion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/study/SectionAccordion.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SlideProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/study/SlideProgress.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-client] (ecmascript) <export default as Lock>");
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
const sections = [
    {
        id: 'section1',
        title: '1. Эхлэл',
        emoji: '🛡️',
        slides: [
            1,
            2,
            3
        ],
        description: 'Нууцлал, хувийн мэдээлэл, дижитал мөр'
    },
    {
        id: 'section2',
        title: '2. Аюулын газар',
        emoji: '⚠️',
        slides: [
            4,
            5,
            6,
            7,
            8
        ],
        description: 'Фишинг, вирус, хяналт, онлайн танихгүй хүмүүс'
    },
    {
        id: 'section3',
        title: '3. Мэдээлэл ба мөнгө',
        emoji: '💰',
        slides: [
            9,
            10
        ],
        description: 'Мэдээлэл худалдаачид'
    },
    {
        id: 'section4',
        title: '4. Таны хамгаалалт',
        emoji: '🔐',
        slides: [
            11,
            12,
            13,
            14
        ],
        description: 'Хүчтэй нууц үг, 2FA, VPN'
    },
    {
        id: 'section5',
        title: '5. Хэцүү нөхцөл',
        emoji: '🆘',
        slides: [
            15
        ],
        description: 'Зураг/чат тарагдал, хакердуулсан'
    },
    {
        id: 'section6',
        title: '6. Эцсийн хэсэг',
        emoji: '🎓',
        slides: [
            16
        ],
        description: '5 гол дүрэм, өнөөдөр хийх зүйл, тусламж'
    }
];
function StudyPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(94);
    if ($[0] !== "4910fb615a2042022c4486c25dfd3aedcab4462af163cdf8e52d70d95e30cb1a") {
        for(let $i = 0; $i < 94; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4910fb615a2042022c4486c25dfd3aedcab4462af163cdf8e52d70d95e30cb1a";
    }
    const { storage, markSlideCompleted, isLoaded } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"])();
    const [expandedSection, setExpandedSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("section1");
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    if (!isLoaded) {
        let t0;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"
                }, void 0, false, {
                    fileName: "[project]/src/app/study/page.tsx",
                    lineNumber: 69,
                    columnNumber: 75
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 69,
                columnNumber: 12
            }, this);
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    }
    let t0;
    if ($[2] !== storage.completedSlides) {
        t0 = storage.completedSlides || [];
        $[2] = storage.completedSlides;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    const completedSlides = t0;
    const completedCount = completedSlides.length;
    let t1;
    if ($[4] !== completedCount) {
        t1 = Math.round(completedCount / 16 * 100);
        $[4] = completedCount;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    const progressPercent = t1;
    let t2;
    if ($[6] !== completedSlides) {
        t2 = ({
            "StudyPage[getSectionProgress]": (sectionSlides)=>{
                const completed = sectionSlides.filter({
                    "StudyPage[getSectionProgress > sectionSlides.filter()]": (s)=>completedSlides.includes(s)
                }["StudyPage[getSectionProgress > sectionSlides.filter()]"]).length;
                const total = sectionSlides.length;
                return {
                    completed,
                    total,
                    percent: total > 0 ? Math.round(completed / total * 100) : 0
                };
            }
        })["StudyPage[getSectionProgress]"];
        $[6] = completedSlides;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    const getSectionProgress = t2;
    let filteredSections;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[8] !== completedCount || $[9] !== completedSlides || $[10] !== expandedSection || $[11] !== getSectionProgress || $[12] !== markSlideCompleted || $[13] !== progressPercent || $[14] !== viewMode) {
        let t10;
        if ($[23] !== getSectionProgress || $[24] !== viewMode) {
            t10 = ({
                "StudyPage[sections.filter()]": (section)=>{
                    if (viewMode === "incomplete") {
                        const prog = getSectionProgress(section.slides);
                        return prog.completed < prog.total;
                    }
                    return true;
                }
            })["StudyPage[sections.filter()]"];
            $[23] = getSectionProgress;
            $[24] = viewMode;
            $[25] = t10;
        } else {
            t10 = $[25];
        }
        filteredSections = sections.filter(t10);
        let t11;
        if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = ({
                "StudyPage[toggleSection]": (sectionId)=>{
                    setExpandedSection({
                        "StudyPage[toggleSection > setExpandedSection()]": (prev)=>prev === sectionId ? null : sectionId
                    }["StudyPage[toggleSection > setExpandedSection()]"]);
                }
            })["StudyPage[toggleSection]"];
            $[26] = t11;
        } else {
            t11 = $[26];
        }
        const toggleSection = t11;
        t7 = "space-y-5 sm:space-y-8 animate-fade-in";
        let t12;
        if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                className: "w-7 h-7 sm:w-8 sm:h-8 text-primary",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/app/study/page.tsx",
                                lineNumber: 160,
                                columnNumber: 131
                            }, this),
                            "Сурах"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 160,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-gray-400 mt-1",
                        children: "16 слайд, 6 сэдэв. Слайд бүрт асуулттай. Уншсаны дараа мэдлэгээ шалгана."
                    }, void 0, false, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 160,
                        columnNumber: 219
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 160,
                columnNumber: 13
            }, this);
            $[27] = t12;
        } else {
            t12 = $[27];
        }
        let t13;
        if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
            t13 = ({
                "StudyPage[<button>.onClick]": ()=>setViewMode("all")
            })["StudyPage[<button>.onClick]"];
            $[28] = t13;
        } else {
            t13 = $[28];
        }
        const t14 = viewMode === "all";
        const t15 = viewMode === "all" ? "primary" : "default";
        let t16;
        if ($[29] !== t15) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                variant: t15,
                children: [
                    "Бүгд (",
                    16,
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 178,
                columnNumber: 13
            }, this);
            $[29] = t15;
            $[30] = t16;
        } else {
            t16 = $[30];
        }
        let t17;
        if ($[31] !== t14 || $[32] !== t16) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: t13,
                className: "cursor-pointer",
                "aria-pressed": t14,
                children: t16
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 186,
                columnNumber: 13
            }, this);
            $[31] = t14;
            $[32] = t16;
            $[33] = t17;
        } else {
            t17 = $[33];
        }
        let t18;
        if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
            t18 = ({
                "StudyPage[<button>.onClick]": ()=>setViewMode("incomplete")
            })["StudyPage[<button>.onClick]"];
            $[34] = t18;
        } else {
            t18 = $[34];
        }
        const t19 = viewMode === "incomplete";
        const t20 = viewMode === "incomplete" ? "primary" : "default";
        const t21 = 16 - completedCount;
        let t22;
        if ($[35] !== t20 || $[36] !== t21) {
            t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                variant: t20,
                children: [
                    "Дуусаагүй (",
                    t21,
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 207,
                columnNumber: 13
            }, this);
            $[35] = t20;
            $[36] = t21;
            $[37] = t22;
        } else {
            t22 = $[37];
        }
        let t23;
        if ($[38] !== t19 || $[39] !== t22) {
            t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: t18,
                className: "cursor-pointer",
                "aria-pressed": t19,
                children: t22
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 216,
                columnNumber: 13
            }, this);
            $[38] = t19;
            $[39] = t22;
            $[40] = t23;
        } else {
            t23 = $[40];
        }
        if ($[41] !== t17 || $[42] !== t23) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                children: [
                    t12,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            t17,
                            t23
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 224,
                        columnNumber: 101
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 224,
                columnNumber: 12
            }, this);
            $[41] = t17;
            $[42] = t23;
            $[43] = t8;
        } else {
            t8 = $[43];
        }
        let t24;
        if ($[44] !== completedCount) {
            t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SlideProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SlideProgress"], {
                completed: completedCount,
                total: 16
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 233,
                columnNumber: 13
            }, this);
            $[44] = completedCount;
            $[45] = t24;
        } else {
            t24 = $[45];
        }
        let t25;
        if ($[46] !== progressPercent) {
            t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-2xl sm:text-3xl font-bold text-primary",
                children: [
                    progressPercent,
                    "%"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 241,
                columnNumber: 13
            }, this);
            $[46] = progressPercent;
            $[47] = t25;
        } else {
            t25 = $[47];
        }
        let t26;
        if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Боловсруулалтын хувь"
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 249,
                columnNumber: 13
            }, this);
            $[48] = t26;
        } else {
            t26 = $[48];
        }
        let t27;
        if ($[49] !== t25) {
            t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t25,
                    t26
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 256,
                columnNumber: 13
            }, this);
            $[49] = t25;
            $[50] = t27;
        } else {
            t27 = $[50];
        }
        let t28;
        if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
            t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-px h-12 bg-gray-200 dark:bg-gray-700 hidden sm:block"
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 264,
                columnNumber: 13
            }, this);
            $[51] = t28;
        } else {
            t28 = $[51];
        }
        let t29;
        if ($[52] !== completedCount) {
            t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-2xl font-bold text-gray-900 dark:text-gray-100",
                children: [
                    completedCount,
                    "/",
                    16
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 271,
                columnNumber: 13
            }, this);
            $[52] = completedCount;
            $[53] = t29;
        } else {
            t29 = $[53];
        }
        let t30;
        if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
            t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Слайд дуусгасан"
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 279,
                columnNumber: 13
            }, this);
            $[54] = t30;
        } else {
            t30 = $[54];
        }
        let t31;
        if ($[55] !== t29) {
            t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t29,
                    t30
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 286,
                columnNumber: 13
            }, this);
            $[55] = t29;
            $[56] = t31;
        } else {
            t31 = $[56];
        }
        let t32;
        if ($[57] !== t27 || $[58] !== t31) {
            t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 text-center sm:text-left",
                children: [
                    t27,
                    t28,
                    t31
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 294,
                columnNumber: 13
            }, this);
            $[57] = t27;
            $[58] = t31;
            $[59] = t32;
        } else {
            t32 = $[59];
        }
        let t33;
        if ($[60] !== t24 || $[61] !== t32) {
            t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                children: [
                    t24,
                    t32
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 303,
                columnNumber: 13
            }, this);
            $[60] = t24;
            $[61] = t32;
            $[62] = t33;
        } else {
            t33 = $[62];
        }
        let t34;
        if ($[63] !== progressPercent) {
            t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                value: progressPercent,
                size: "lg",
                showLabel: false,
                className: "mt-4"
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 312,
                columnNumber: 13
            }, this);
            $[63] = progressPercent;
            $[64] = t34;
        } else {
            t34 = $[64];
        }
        let t35;
        if ($[65] !== completedCount) {
            t35 = completedCount === 16 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 flex items-center justify-center gap-2 text-success",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                        className: "w-5 h-5",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 320,
                        columnNumber: 112
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-medium",
                        children: "Бүх слайдуудыг дуусгалаа! 🎉"
                    }, void 0, false, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 320,
                        columnNumber: 166
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 320,
                columnNumber: 38
            }, this);
            $[65] = completedCount;
            $[66] = t35;
        } else {
            t35 = $[66];
        }
        if ($[67] !== t33 || $[68] !== t34 || $[69] !== t35) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "lg",
                children: [
                    t33,
                    t34,
                    t35
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 327,
                columnNumber: 12
            }, this);
            $[67] = t33;
            $[68] = t34;
            $[69] = t35;
            $[70] = t9;
        } else {
            t9 = $[70];
        }
        t5 = "sections-heading";
        if ($[71] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "sections-heading",
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6",
                children: "Сэдвүүд"
            }, void 0, false, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 337,
                columnNumber: 12
            }, this);
            $[71] = t6;
        } else {
            t6 = $[71];
        }
        t3 = "space-y-4";
        let t36;
        if ($[72] !== completedSlides || $[73] !== expandedSection || $[74] !== getSectionProgress || $[75] !== markSlideCompleted) {
            t36 = ({
                "StudyPage[filteredSections.map()]": (section_0)=>{
                    const prog_0 = getSectionProgress(section_0.slides);
                    const isExpanded = expandedSection === section_0.id;
                    const isComplete = prog_0.completed === prog_0.total;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SectionAccordion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SectionAccordion"], {
                        section: section_0,
                        progress: prog_0,
                        isExpanded: isExpanded,
                        isComplete: isComplete,
                        onToggle: {
                            "StudyPage[filteredSections.map() > <SectionAccordion>.onToggle]": ()=>toggleSection(section_0.id)
                        }["StudyPage[filteredSections.map() > <SectionAccordion>.onToggle]"],
                        completedSlides: completedSlides,
                        onSlideComplete: markSlideCompleted
                    }, section_0.id, false, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 350,
                        columnNumber: 18
                    }, this);
                }
            })["StudyPage[filteredSections.map()]"];
            $[72] = completedSlides;
            $[73] = expandedSection;
            $[74] = getSectionProgress;
            $[75] = markSlideCompleted;
            $[76] = t36;
        } else {
            t36 = $[76];
        }
        t4 = filteredSections.map(t36);
        $[8] = completedCount;
        $[9] = completedSlides;
        $[10] = expandedSection;
        $[11] = getSectionProgress;
        $[12] = markSlideCompleted;
        $[13] = progressPercent;
        $[14] = viewMode;
        $[15] = filteredSections;
        $[16] = t3;
        $[17] = t4;
        $[18] = t5;
        $[19] = t6;
        $[20] = t7;
        $[21] = t8;
        $[22] = t9;
    } else {
        filteredSections = $[15];
        t3 = $[16];
        t4 = $[17];
        t5 = $[18];
        t6 = $[19];
        t7 = $[20];
        t8 = $[21];
        t9 = $[22];
    }
    let t10;
    if ($[77] !== t3 || $[78] !== t4) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/app/study/page.tsx",
            lineNumber: 391,
            columnNumber: 11
        }, this);
        $[77] = t3;
        $[78] = t4;
        $[79] = t10;
    } else {
        t10 = $[79];
    }
    let t11;
    if ($[80] !== t10 || $[81] !== t5 || $[82] !== t6) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            "aria-labelledby": t5,
            children: [
                t6,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/study/page.tsx",
            lineNumber: 400,
            columnNumber: 11
        }, this);
        $[80] = t10;
        $[81] = t5;
        $[82] = t6;
        $[83] = t11;
    } else {
        t11 = $[83];
    }
    let t12;
    if ($[84] !== filteredSections.length || $[85] !== viewMode) {
        t12 = filteredSections.length === 0 && viewMode === "incomplete" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "lg",
            className: "text-center bg-success/5 border-success/20",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-16 h-16 text-success mx-auto mb-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/study/page.tsx",
                    lineNumber: 410,
                    columnNumber: 166
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2",
                    children: "Баяр хүргэе! 🎉"
                }, void 0, false, {
                    fileName: "[project]/src/app/study/page.tsx",
                    lineNumber: 410,
                    columnNumber: 248
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: "Танд дуусаагүй слайд алга. Бүх 16 слайдыг амжилттай боловсрууллаа."
                }, void 0, false, {
                    fileName: "[project]/src/app/study/page.tsx",
                    lineNumber: 410,
                    columnNumber: 340
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/study/page.tsx",
            lineNumber: 410,
            columnNumber: 73
        }, this);
        $[84] = filteredSections.length;
        $[85] = viewMode;
        $[86] = t12;
    } else {
        t12 = $[86];
    }
    let t13;
    if ($[87] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                        className: "w-4 h-4 text-primary",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/study/page.tsx",
                        lineNumber: 419,
                        columnNumber: 225
                    }, this),
                    "Таны унших прогресс зөвхөн таны төхөөрөмж дээр (localStorage) хадгалагдана."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/study/page.tsx",
                lineNumber: 419,
                columnNumber: 118
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/study/page.tsx",
            lineNumber: 419,
            columnNumber: 11
        }, this);
        $[87] = t13;
    } else {
        t13 = $[87];
    }
    let t14;
    if ($[88] !== t11 || $[89] !== t12 || $[90] !== t7 || $[91] !== t8 || $[92] !== t9) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            children: [
                t8,
                t9,
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/study/page.tsx",
            lineNumber: 426,
            columnNumber: 11
        }, this);
        $[88] = t11;
        $[89] = t12;
        $[90] = t7;
        $[91] = t8;
        $[92] = t9;
        $[93] = t14;
    } else {
        t14 = $[93];
    }
    return t14;
}
_s(StudyPage, "mJ1aBkuCTKh6JaJPl/YIiS9xkd0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"]
    ];
});
_c = StudyPage;
var _c;
__turbopack_context__.k.register(_c, "StudyPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/study/SectionAccordion.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SectionAccordion",
    ()=>SectionAccordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SlideCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/study/SlideCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
const slideContent = {
    1: {
        id: 1,
        section: 'section1',
        sectionTitle: '1. Эхлэл',
        emoji: '🛡️',
        title: 'Кибер аюулгүй байдал юу вэ?',
        content: 'Кибер аюулгүй байдал гэдэг нь интернэт, компьютер, утасны тэргүү зэрэг дижитал технологийг ашиглан мэдээлэл, нууцлал, мөнгө өөрийгөө хамгаалах чадвар юм. Энэ нь зөвхөн программчдын зүйл биш, бүх хэрэглэгчийн шаардлагатай мэдлэг юм.',
        keyPoints: [
            'Нууцлал = Таны эрх',
            'Хувийн мэдээлэл = Таны эзэмш',
            'Дижитал мөр = Таны аюулгүй байдал'
        ],
        miniQuiz: {
            question: 'Кибер аюулгүй байдал хэнд зориулагдсан вэ?',
            options: [
                'Зөвхөн программчдад',
                'Бүх интернэт хэрэглэгчдэд',
                'Зөвхөн байгууллагад',
                'Хакерийн эсрэг'
            ],
            correct: 1,
            explanation: 'Кибер аюулгүй байдал нь интернэт ашиглагч бүх хүмүүст зориулагдсан. Таны мэдээлэл, нууцлал, мөнгө хамгаалах нь таны өөрийн зорилго юм.'
        }
    },
    2: {
        id: 2,
        section: 'section1',
        sectionTitle: '1. Эхлэл',
        emoji: '🛡️',
        title: 'Хувийн мэдээлэл гэж юу вэ?',
        content: 'Хувийн мэдээлэл гэдэг нь таныг таних боломжтой бүх мэдээлэл юм: нэр, хаяг, утасны дугаар, имэйл, утасны загвар, IP хаяг, биометрик мэдээлэл, सोшл медиа профайл зэрэг. Энэ мэдээллийг хэн яаж ашиглаж байгааг мэдэх чухал.',
        keyPoints: [
            'Нэр, хаяг, утас, имэйл',
            'IP хаяг, загварын мэдээлэл',
            'Биометрик, сошл профайл'
        ],
        miniQuiz: {
            question: 'Дараахын аль нэг нь хувийн мэдээлэл биш юу?',
            options: [
                'Нэр',
                'IP хаяг',
                'Үл хөдлөх хөрөнгийн зарлага',
                'Утасны дугаар'
            ],
            correct: 2,
            explanation: 'Үл хөдлөх хөрөнгийн зарлага нь ерөнхий мэдээлэл бөгөөд таныг шууд таних боломжгүй. Бусад нь хувийн мэдээлэл юм.'
        }
    },
    3: {
        id: 3,
        section: 'section1',
        sectionTitle: '1. Эхлэл',
        emoji: '🛡️',
        title: 'Дижитал мөр гэж юу вэ?',
        content: 'Таны интернэт дээр үлдээсэн бүх мэдээлэл (комментариууд, зураг, лайк, хайлтын түүх, худалдан авалтын түүх) нь "дижитал мөр" болдог. Энэ мөр устгах өргөн хэцүү, учир нь мэдээлэл серверт, бусад хэрэглэгчийн төхөөрөмжт хадгалагдана.',
        keyPoints: [
            'Интернэтэд нэг удаа орон мэдээлэл = устгах боломжгүй',
            'Ажлын байр, сургууль, хакерийг нь таны мөрээр нь хайж олдог',
            'Одоо явуулж буй мэдээлэл 10 жил дараа харагдах боломжтой'
        ],
        miniQuiz: {
            question: 'Дижитал мөр яагаад чухал вэ?',
            options: [
                'Устгах боломжтой',
                'Ажлын байр, сургууль шалгадаг',
                'Зөвхөн хакерийг хамааралтай',
                'Мэдээлэл серверт хадгалагдахгүй'
            ],
            correct: 1,
            explanation: 'Ажлын байр, сургууль, дахин эхлүүлэгч зэрэг таны нэрийг гуглээр хайж, дижитал мөрийг шалгаж байна. Энэ нь таны нэр хүн, боловсрол, ажлын боломжийг нөлөөлдөг.'
        }
    },
    4: {
        id: 4,
        section: 'section2',
        sectionTitle: '2. Аюулын газар',
        emoji: '⚠️',
        title: 'Фишинг (Phishing) гэж юу вэ?',
        content: 'Фишинг гэдэг нь албан ёсны байгууллага (банк, фейсбүүк, гугл, ерөнхийлөгч) байхыг стийлж, нууц үг, картын мэдээлэл, хувийн мэдээлэл гомдлох сайбер халдвар юм. Мэйл, СМС, мессенжер, нक вэбсайт аргаар ирнэ.',
        keyPoints: [
            'Албан ёсны байгууллага байхыг стийлнэ',
            'Шатрахуу, эрсдэлтэй үг ашиглаж давамгая хурдан үйлдэл шаардаг',
            'Нууц үг, картын мэдээлэл, 2FA код гомдлно'
        ],
        miniQuiz: {
            question: 'Фишинг мэйлээс яаж сэргийлэх вэ?',
            options: [
                'Мэйлд ирсэн линк дарах',
                'Имэйл хаягийг шалгах, албан ёсны вэбсайт руу шууд очих',
                'Мэдээлэл өгч туслах',
                'Мэйлийг устгах'
            ],
            correct: 1,
            explanation: 'Фишинг мэйлд ирсэн линк дарахаас зайлсхийж, албан ёсны вэбсайт (жишээ нь bank.mn) руу шууд орох ёстой. Имэйл хаяг (sender address)-ийг албан ёсны домэйнтэй төстэй эсэхийг шалгана уу.'
        }
    },
    5: {
        id: 5,
        section: 'section2',
        sectionTitle: '2. Аюулын газар',
        emoji: '⚠️',
        title: 'Вирус, малвар, рэнсомвеэр',
        content: 'Малвар (Malware) гэдэг нь таны төхөөрөмжийг бооллох, мэдээлэл татгах, зарим үйлдлийг атуулах зориулалттай муу программ юм. Төрөл: Вирус (файлд орж тарагдах), Троян (уян хатан программ байхыг стийлнэ), Рэнсомвеэр (файлуудыг шифрлэн мөнгө шаардаг).',
        keyPoints: [
            'Вирус: файл дотроо тарагдах',
            'Троян: уян хатан программ байхыг стийлнэ',
            'Рэнсомвеэр: файл шифрлэн мөнгө шаардаг'
        ],
        miniQuiz: {
            question: 'Рэнсомвеэр яаж ажилладаг вэ?',
            options: [
                'Файлуудыг устгана',
                'Файлуудыг шифрлэн, сэргээхийн тулд мөнгө шаардаг',
                'Компьютерийг удаашуулна',
                'Зөвхөн браузерт ажиллана'
            ],
            correct: 1,
            explanation: 'Рэнсомвеэр таны бүх чухал файл (зураг, баримт, бааз) шифрлэн, "мөнгө илгээвэл atлах код өгнө" гэж шаардаг. Бэкап байхгүй бол файл сэргээх боломжгүй.'
        }
    },
    6: {
        id: 6,
        section: 'section2',
        sectionTitle: '2. Аюулын газар',
        emoji: '⚠️',
        title: 'Онлайн хяналт ба тракер',
        content: 'Вэбсайт, аппууд куки, пиксел, фингерпринтинг зэрэг технологи ашиглан таны хөдөлгөөн (юу үзсэн, хэзээ, хэрхэн ходиж байгаа) бичнэ. Эдгээр мэдээллийг зар сурталчилгаа, профайл бүтээх, 3-р таллуудад зарах зорилгоор ашигладаг.',
        keyPoints: [
            'Куки: вэбсайт таньд хадгаладаг жижиг файл',
            'Пиксел: мэйл/вэб хаанаа нээсэн эсэхийг бичнэ',
            'Фингерпринтинг: браузер, төхөөрөмжийн онцлогуураар таних'
        ],
        miniQuiz: {
            question: 'Тракер яаж ажилладаг вэ?',
            options: [
                'Зөвхөн куки ашигладаг',
                'Куки, пиксел, фингерпринтинг зэрэг олон технологи ашигладаг',
                'Зөвхөн мобайл апп',
                'Зөвхөн сошл медиа'
            ],
            correct: 1,
            explanation: 'Тракерууд куки, пиксел (tracking pixel), браузер фингерпринтинг (скриний хэмжээ, фонт, таймзоне зэрэг) зэрэг олон технологийг нэгдүүлж таныг дагаж мэднэ.'
        }
    },
    7: {
        id: 7,
        section: 'section2',
        sectionTitle: '2. Аюулын газар',
        emoji: '⚠️',
        title: 'Онлайн танихгүй хүмүүс (Grooming)',
        content: 'Груминг (Grooming) гэдэг нь хүүхдийн аюулгүй байдлыг эрсдэлд оруулах зорилготой, онлайн танихгүй хүн хүүхэдтэй адилхан насны хүн байхыг стийлж, найзууд болж, дараа нь зураг, видео, хувийн мэдээлэл гомдлох, уулзах шаарддаг алдаагүй халдвар юм.',
        keyPoints: [
            'Онлайн танихгүй хүн = аюултай',
            'Нас хэрэглэгчийн профайлдаа алдаагүй',
            'Зураг/видео шаадалд аюулгүй байхгүй',
            'Эрхэм зүйлс эцэг эх, багш, полис руу хэлнэ'
        ],
        miniQuiz: {
            question: 'Онлайн танихгүй хүн зураг шаадалд яаж хариулах вэ?',
            options: [
                'Зураг илгээх',
                'Блоклох, эцэг эх/багш/полис руу хэлэх',
                'Уулзах уу? гэж асуух',
                'Нууц үг өгч аюулгүй байлгах'
            ],
            correct: 1,
            explanation: 'Хэзээ ч зураг, видео, хувийн мэдээлэл өгөхгүй. Блоклох, блоклохын тухай эцэг эх, багш, 102 (хүүхдийн хамгаалалтын салбар) руу мэдэгдэнэ.'
        }
    },
    8: {
        id: 8,
        section: 'section2',
        sectionTitle: '2. Аюулын газар',
        emoji: '⚠️',
        title: 'Сайбер дагалдаа (Cyberbullying)',
        content: 'Сайбер дагалдаа гэдэг нь интернэт, сошл медиа, мессенжер ашиглан бусдыг хайрцаг, нэр солигдох, уялдаа хийх, нууц мэдээлэл тараах, 그룹-аас хасах зэрэг дагалдах үйлдэл юм. Энэ нь тусгайлан хүүхдүүд, тэргүүдд их нөлөөлдөг.',
        keyPoints: [
            'Онлайн хайрцах, нэр солигдох',
            'Нууц мэдээлэл, зураг тараах',
            'Групп, чат-аас хасах',
            'Эрхэм зүйлс тусламж авах (102, 108)'
        ],
        miniQuiz: {
            question: 'Сайбер дагалдаа үздэг бол яах вэ?',
            options: [
                'Ижил хариу өгөх',
                'Дүдэнэ, блоклж, багш/эцэг эх/102 руу хэлэх',
                'Нууцлаарай',
                'Устгаад явах'
            ],
            correct: 1,
            explanation: 'Ижил хариу өгөхгүй. Дүднэ (скриншот авна), блоклно, эрхэм хүнийг (багш, эцэг эх, 102-р хөтөч) мэдэгдэнэ. Монгол Улсад сайбер дагалдаа нь хулгайны нэг төрөл юм.'
        }
    },
    9: {
        id: 9,
        section: 'section3',
        sectionTitle: '3. Мэдээлэл ба мөнгө',
        emoji: '💰',
        title: 'Мэдээлэл худалдаач (Data Broker)',
        content: 'Мэдээлэл худалдаач гэдэг нь хэрэглэгчийн мэдээлэл (имэйл, утас, хаяг, худалдааны түүх, замаар, сошл медиа мэдээлэл) цуглуулж, 3-р таллуудад (зар сурталчилгаа, кредит, салбарын түшмэл) зардаг/худалдаг компаниуд юм. Таны мэдээлэл таны эрх мэдэлгүйгээр худалдагдаж байна.',
        keyPoints: [
            'Таны мэдээлэл = мөнгө',
            'Спам мэйл, дуудлага = худалдаачийн үр дүн',
            'Опт-хау (opt-out) аргаар устгах боломжтой'
        ],
        miniQuiz: {
            question: 'Таны имэйл яагаад спам мэйл хүлээж байгаа вэ?',
            options: [
                'Имэйл хаяг нь нууц',
                'Мэдээлэл худалдаачид таны мэдээлэл худалдаг',
                'Гугл спам илгээдэг',
                'Имэйл провайдер спам илгээдэг'
            ],
            correct: 1,
            explanation: 'Мэдээлэл худалдаачид таны имэйл, утас, замаар зэргийг цуглуулж зар сурталчилгаа, кредит зэргийн компаниудад худалдаг. Энэ нь спам мэйл, дуудлагын эх үүсвэр болдог.'
        }
    },
    10: {
        id: 10,
        section: 'section3',
        sectionTitle: '3. Мэдээлэл ба мөнгө',
        emoji: '💰',
        title: 'Таны мэдээлэл яаж цуглуулагддаг вэ?',
        content: 'Таны мэдээлэл дараах замаар цуглуулагдана: Сошл медиа профайл (паблик мэдээлэл), вэбсайт болон аппуудын тохиргоо (байршил, контакт, камера), онлайн худалдаа (худалдан авалтын түүх), мобайл аппуудын хérés (микрофон, камера, SMS), публик Wi-Fi (шифрлээгүй хөдөлгөөн).',
        keyPoints: [
            'Сошл медиа: паблик мэдээлэл авагдах',
            'Аппуудын хérés: зориулаасаа илүү авах',
            'Публик Wi-Fi: хөдөлгөөн уншигдах'
        ],
        miniQuiz: {
            question: 'Публик Wi-Fi дээр ямар мэдээлэл эрсдэлд байдаг вэ?',
            options: [
                'Зөвхөн вэбсайтын нэр',
                'Шифрлээгүй бүх хөдөлгөөн (нууц үг, мэйл зэрэг)',
                'Зөвхөн зураг',
                'Эрсдэлгүй'
            ],
            correct: 1,
            explanation: 'Публик Wi-Fi (кафэ, нисэх буудал, сургууль) дээр VPN ашиглахгүй бол таны бүх хөдөлгөөн (нууц үг, мэйл, картын мэдээлэл) бусд уншиж болох байдлаар явагдаж байна.'
        }
    },
    11: {
        id: 11,
        section: 'section4',
        sectionTitle: '4. Таны хамгаалалт',
        emoji: '🔐',
        title: 'Хүчтэй нууц үг үүсгэх арга (Passphrase)',
        content: 'Хүчтэй нууц үг = 12+ тэмдэгт, том/жижиг үсэг, тоо, тэмдэгт. Гэхдээ нарийвчлалтай нь унших "пасфраз" (3-5 санамсаргүй үг) илүү сайн. Diceware арга: зургааantal талтай шагаас 5 удаа шоо, үг олох.',
        keyPoints: [
            '12+ тэмдэгт, том/жижиг, тоо, тэмдэгт',
            'Пасфраз: 3-5 санамсаргүй үг (horse-battery-staple-correct)',
            'Бүх нэр төрлөөр өөр нууц үг',
            'Нууц үгийн удирдагч (Bitwarden, 1Password, KeePass) ашиглах'
        ],
        miniQuiz: {
            question: 'Дараахын аль нь үнэхээр хүчтэй нууц үг вэ?',
            options: [
                'Password123',
                'MyBirthday1990',
                'horse-battery-staple-correct',
                '12345678'
            ],
            correct: 2,
            explanation: 'horse-battery-staple-correct нь 4 санамсаргүй үгээс бүрдсэн пасфраз бөгөөд энтропи өндөр, нарийвчлалтай нь уншигдах. Бусад нь хялбар татварын түлхүүр үг, эсвэл товч, энгийн нууц үг юм.'
        }
    },
    12: {
        id: 12,
        section: 'section4',
        sectionTitle: '4. Таны хамгаалалт',
        emoji: '🔐',
        title: '2FA (Хоёр факторын баталгаажуулалт)',
        content: '2FA гэдэг нь нууц үг + дараагийн фактор (SMS код, Authenticator апп, биометрик, hardware key) шаарддаг аюулгүй байдлын арга юм. Нууц үг лягчдаа 2FA идэвхитэй бол данс руу нэвтрэх боломжгүй.',
        keyPoints: [
            'SMS 2FA: хялбар гээд SIM-swap аюултай',
            'Authenticator апп (Google Auth, Authy, Microsoft Auth): 30 сек бүр солигдог код',
            'Hardware key (YubiKey): хамгийн аюулгүй',
            'Бүх чухал нэр төрлөөр 2FA идэвхжүүлэх'
        ],
        miniQuiz: {
            question: 'Хамгийн аюулгүй 2FA арга ямар вэ?',
            options: [
                'SMS код',
                'Email код',
                'Authenticator апп / Hardware key',
                'Асуулт хариулт'
            ],
            correct: 2,
            explanation: 'SMS код SIM-swap халдварт аюултай. Authenticator апп (Google Authenticator, Authy) эсвэл Hardware key (YubiKey) нь хамгийн аюулгүй арга юм.'
        }
    },
    13: {
        id: 13,
        section: 'section4',
        sectionTitle: '4. Таны хамгаалалт',
        emoji: '🔐',
        title: 'VPN (Virtual Private Network)',
        content: 'VPN таны интернэт хөдөлгөөнөө шифрлэн, IP хаягаа нууна. Публик Wi-Fi дээр банкны апп, мэйл, чухал нэвтрэлт хийхэд VPN шаардлагатай. Гэхдээ VPN провайдер таны мэдээлэл үзэх боломжтой болно, учир нь албан ёсны, нэрийг нэрийг нэмэгдүүлдэг VPN сонгох ёстой.',
        keyPoints: [
            'Интернэт хөдөлгөөн шифрлэгдэнэ',
            'IP хаяг нуугдана',
            'Публик Wi-Fi дээр аюулгүй',
            'Албан ёсны, нэрийг нэмэгдүүлдэг VPN сонгох'
        ],
        miniQuiz: {
            question: 'VPN яагаад хэрэгтэй вэ?',
            options: [
                'Интернэт хурдан болгохын тулд',
                'Публик Wi-Fi дээр хөдөлгөөн шифрлэх, IP нуух тулд',
                'Вэбсайт нээх хурд нь нэмэгдүүлэх',
                'Бүх вирус устгах'
            ],
            correct: 1,
            explanation: 'VPN таны хөдөлгөөн шифрлэн, IP хаягаа нууна. Публик Wi-Fi (кафэ, нисэх буудал) дээр банкны апп, мэйл нэвтрэхэд VPN ашиглах нь чухал.'
        }
    },
    14: {
        id: 14,
        section: 'section4',
        sectionTitle: '4. Таны хамгаалалт',
        emoji: '🔐',
        title: 'Нууц үгийн удирдагч (Password Manager)',
        content: 'Нууц үгийн удирдагч нь бүх нууц үгийг нэг master password-т хадгалж, автоматаар нэвтрүүлнэ. Та 100+ нууц үгтэй байж болно, гээд зөвхөн 1 master password санах ёстой. Санамсаргүй хүчтэй нууц үг үүсгэж өгдөг.',
        keyPoints: [
            '1 master password = бүх нууц үг',
            'Санамсаргүй хүчтэй нууц үг үүсгэнэ',
            'Автоматаар нэвтрүүлнэ (авто-талбар)',
            'Bitwarden (бүхлээ хээрийн), 1Password, KeePass (локал)'
        ],
        miniQuiz: {
            question: 'Нууц үгийн удирдагчийн гол давуу тал юу вэ?',
            options: [
                'Нууц үг санах хэрэггүй',
                'Бүх нэр төрлөөр өөр хүчтэй нууц үг ашиглах боломжтой',
                'Бүгд нэг хэсэгт байдаг',
                'Бүгд зөв'
            ],
            correct: 3,
            explanation: 'Нууц үгийн удирдагч та бүх нэр төрлөөр өөр өөр, хүчтэй, санамсаргүй нууц үг ашиглах боломжийг олгодог. Та зөвхөн 1 master password санаж байна.'
        }
    },
    15: {
        id: 15,
        section: 'section5',
        sectionTitle: '5. Хэцүү нөхцөл',
        emoji: '🆘',
        title: 'Зураг/чат тарагдал, хакердуулсан тохиолдолд яах вэ?',
        content: 'Хэрэв таны нууц зураг, чат, мэдээлэл тарагдсан бол: 1) Дүднэ (скриншот, линк), 2) Вэбсайт/апп дэмжлэг руу мэдэгдэнэ (report), 3) Эцэг эх, багш, 102 (хүүхдийн хамгаалалт), 108 (ерөнхий) руу хэлнэ, 4) Дансанд 2FA идэвхжүүлнэ, нууц үг солино, 5) HaveIBeenPwned.sh шалгана.',
        keyPoints: [
            'Дүднэ (скриншот авна)',
            'Платформ дэмжлэгт мэдэгдэнэ (Report)',
            '102 (хүүхэд), 108 (ерөнхий) дуудна',
            '2FA идэвхжүүлнэ, нууц үг солино',
            'HaveIBeenPwned.com шалгана'
        ],
        miniQuiz: {
            question: 'Нууц зураг тарагдсандаа эхэнд юу хийх вэ?',
            options: [
                'Уучлараа',
                'Дүднэ (скриншот), платформд мэдэгдэнэ, 102/108 руу хэлнэ',
                'Устгаад явах',
                'Хүнийхэн хэлж чадахгүй'
            ],
            correct: 1,
            explanation: 'Эхэнд дүднэ (скриншот, линк авна), пlynформ дэмжлэгт (Facebook, Instagram, Telegram зэрэг) мэдэгдэнэ (Report товч), эцэг эх/багш/102/108 руу хэлнэ.'
        }
    },
    16: {
        id: 16,
        section: 'section6',
        sectionTitle: '6. Эцсийн хэсэг',
        emoji: '🎓',
        title: '5 гол дүрэм + Өнөөдөр хийх нэг зүйл + Тусламж',
        content: '1) Нууцлал = Таны эрх. 2) Фишинг = Ли дархгүй. 3) Нууц үг = Пасфраз + 2FA. 4) VPN = Публик Wi-Fi дээр. 5) Хэцүү нөхцөл = Дүднэ + 102/108. Өнөөдөр хийх нэг зүйл: 2FA идэвхжүүлэх, пасфраз үүсгэх, VPN суух, геотаг устгах, HaveIBeenPwned шалгах.',
        keyPoints: [
            '1. Нууцлал = Эрх',
            '2. Фишинг = Ли дархгүй',
            '3. Нууц үг = Пасфраз + 2FA',
            '4. VPN = Публик Wi-Fi дээр',
            '5. Хэцүү нөхцөл = 102/108'
        ],
        miniQuiz: {
            question: '5 гол дүрэмдээс аль нэг нь биш юу?',
            options: [
                'Нууцлал = Таны эрх',
                'Фишинг = Ли дархгүй',
                'Нууц үг = 123456',
                'VPN = Публик Wi-Fi дээр'
            ],
            correct: 2,
            explanation: 'Нууц үг = 123456 буруу. Зөв нь: Нууц үг = Пасфраз + 2FA. Хүчтэй пасфраз ба 2FA ашиглах нь хамгийн чухал.'
        }
    }
};
function SectionAccordion(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(77);
    if ($[0] !== "f6e1ebc1ac953447f31dc33a2912d88f0df2ca2e5b8fca70d274a1f8603bbeb1") {
        for(let $i = 0; $i < 77; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f6e1ebc1ac953447f31dc33a2912d88f0df2ca2e5b8fca70d274a1f8603bbeb1";
    }
    const { section, progress, isExpanded, isComplete, onToggle, completedSlides, onSlideComplete } = t0;
    let T0;
    let T1;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[1] !== completedSlides || $[2] !== isComplete || $[3] !== isExpanded || $[4] !== onSlideComplete || $[5] !== onToggle || $[6] !== progress.completed || $[7] !== progress.percent || $[8] !== progress.total || $[9] !== section.description || $[10] !== section.emoji || $[11] !== section.id || $[12] !== section.slides || $[13] !== section.title) {
        const sectionSlides = section.slides.map(_SectionAccordionSectionSlidesMap).filter(Boolean);
        T1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"];
        t7 = "outlined";
        t8 = `overflow-hidden transition-all ${isComplete ? "border-success/30 bg-success/5" : ""}`;
        const t10 = `${section.id}-content`;
        let t11;
        if ($[25] !== section.emoji) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl",
                children: section.emoji
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 307,
                columnNumber: 13
            }, this);
            $[25] = section.emoji;
            $[26] = t11;
        } else {
            t11 = $[26];
        }
        let t12;
        if ($[27] !== section.title) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-semibold text-gray-900 dark:text-gray-100 truncate",
                children: section.title
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 315,
                columnNumber: 13
            }, this);
            $[27] = section.title;
            $[28] = t12;
        } else {
            t12 = $[28];
        }
        let t13;
        if ($[29] !== section.description) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400 truncate",
                children: section.description
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 323,
                columnNumber: 13
            }, this);
            $[29] = section.description;
            $[30] = t13;
        } else {
            t13 = $[30];
        }
        let t14;
        if ($[31] !== t12 || $[32] !== t13) {
            t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    t12,
                    t13
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 331,
                columnNumber: 13
            }, this);
            $[31] = t12;
            $[32] = t13;
            $[33] = t14;
        } else {
            t14 = $[33];
        }
        const t15 = isComplete ? "success" : "primary";
        let t16;
        if ($[34] !== progress.percent || $[35] !== t15) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                value: progress.percent,
                size: "sm",
                showLabel: false,
                className: "w-24",
                color: t15
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 341,
                columnNumber: 13
            }, this);
            $[34] = progress.percent;
            $[35] = t15;
            $[36] = t16;
        } else {
            t16 = $[36];
        }
        let t17;
        if ($[37] !== progress.completed || $[38] !== progress.total) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm font-medium text-gray-900 dark:text-gray-100 w-16 text-right",
                children: [
                    progress.completed,
                    "/",
                    progress.total
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 350,
                columnNumber: 13
            }, this);
            $[37] = progress.completed;
            $[38] = progress.total;
            $[39] = t17;
        } else {
            t17 = $[39];
        }
        let t18;
        if ($[40] !== isComplete) {
            t18 = isComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "w-5 h-5 text-success",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 359,
                columnNumber: 27
            }, this);
            $[40] = isComplete;
            $[41] = t18;
        } else {
            t18 = $[41];
        }
        let t19;
        if ($[42] !== t16 || $[43] !== t17 || $[44] !== t18) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 flex-shrink-0",
                children: [
                    t16,
                    t17,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 367,
                columnNumber: 13
            }, this);
            $[42] = t16;
            $[43] = t17;
            $[44] = t18;
            $[45] = t19;
        } else {
            t19 = $[45];
        }
        let t20;
        if ($[46] !== t11 || $[47] !== t14 || $[48] !== t19) {
            t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 flex-1 min-w-0",
                children: [
                    t11,
                    t14,
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 377,
                columnNumber: 13
            }, this);
            $[46] = t11;
            $[47] = t14;
            $[48] = t19;
            $[49] = t20;
        } else {
            t20 = $[49];
        }
        let t21;
        if ($[50] !== isExpanded) {
            t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 text-primary",
                children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                    className: "w-5 h-5"
                }, void 0, false, {
                    fileName: "[project]/src/components/study/SectionAccordion.tsx",
                    lineNumber: 387,
                    columnNumber: 81
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                    className: "w-5 h-5"
                }, void 0, false, {
                    fileName: "[project]/src/components/study/SectionAccordion.tsx",
                    lineNumber: 387,
                    columnNumber: 117
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 387,
                columnNumber: 13
            }, this);
            $[50] = isExpanded;
            $[51] = t21;
        } else {
            t21 = $[51];
        }
        if ($[52] !== isExpanded || $[53] !== onToggle || $[54] !== t10 || $[55] !== t20 || $[56] !== t21) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onToggle,
                className: "w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50",
                "aria-expanded": isExpanded,
                "aria-controls": t10,
                children: [
                    t20,
                    t21
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SectionAccordion.tsx",
                lineNumber: 394,
                columnNumber: 12
            }, this);
            $[52] = isExpanded;
            $[53] = onToggle;
            $[54] = t10;
            $[55] = t20;
            $[56] = t21;
            $[57] = t9;
        } else {
            t9 = $[57];
        }
        t3 = `${section.id}-content`;
        t4 = `transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0 hidden"}`;
        t5 = "region";
        t6 = `${section.title} слайдууд`;
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"];
        t1 = "pt-0 pb-4 px-4 space-y-4";
        let t22;
        if ($[58] !== completedSlides || $[59] !== onSlideComplete) {
            t22 = ({
                "SectionAccordion[sectionSlides.map()]": (slide)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$study$2f$SlideCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SlideCard"], {
                        slide: slide,
                        isCompleted: completedSlides.includes(slide.id),
                        onToggleComplete: {
                            "SectionAccordion[sectionSlides.map() > <SlideCard>.onToggleComplete]": ()=>onSlideComplete(slide.id)
                        }["SectionAccordion[sectionSlides.map() > <SlideCard>.onToggleComplete]"],
                        onMiniQuizAnswer: _SectionAccordionSectionSlidesMapSlideCardOnMiniQuizAnswer
                    }, slide.id, false, {
                        fileName: "[project]/src/components/study/SectionAccordion.tsx",
                        lineNumber: 413,
                        columnNumber: 59
                    }, this)
            })["SectionAccordion[sectionSlides.map()]"];
            $[58] = completedSlides;
            $[59] = onSlideComplete;
            $[60] = t22;
        } else {
            t22 = $[60];
        }
        t2 = sectionSlides.map(t22);
        $[1] = completedSlides;
        $[2] = isComplete;
        $[3] = isExpanded;
        $[4] = onSlideComplete;
        $[5] = onToggle;
        $[6] = progress.completed;
        $[7] = progress.percent;
        $[8] = progress.total;
        $[9] = section.description;
        $[10] = section.emoji;
        $[11] = section.id;
        $[12] = section.slides;
        $[13] = section.title;
        $[14] = T0;
        $[15] = T1;
        $[16] = t1;
        $[17] = t2;
        $[18] = t3;
        $[19] = t4;
        $[20] = t5;
        $[21] = t6;
        $[22] = t7;
        $[23] = t8;
        $[24] = t9;
    } else {
        T0 = $[14];
        T1 = $[15];
        t1 = $[16];
        t2 = $[17];
        t3 = $[18];
        t4 = $[19];
        t5 = $[20];
        t6 = $[21];
        t7 = $[22];
        t8 = $[23];
        t9 = $[24];
    }
    let t10;
    if ($[61] !== T0 || $[62] !== t1 || $[63] !== t2) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            className: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/study/SectionAccordion.tsx",
            lineNumber: 463,
            columnNumber: 11
        }, this);
        $[61] = T0;
        $[62] = t1;
        $[63] = t2;
        $[64] = t10;
    } else {
        t10 = $[64];
    }
    let t11;
    if ($[65] !== t10 || $[66] !== t3 || $[67] !== t4 || $[68] !== t5 || $[69] !== t6) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: t3,
            className: t4,
            role: t5,
            "aria-label": t6,
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/components/study/SectionAccordion.tsx",
            lineNumber: 473,
            columnNumber: 11
        }, this);
        $[65] = t10;
        $[66] = t3;
        $[67] = t4;
        $[68] = t5;
        $[69] = t6;
        $[70] = t11;
    } else {
        t11 = $[70];
    }
    let t12;
    if ($[71] !== T1 || $[72] !== t11 || $[73] !== t7 || $[74] !== t8 || $[75] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            variant: t7,
            className: t8,
            children: [
                t9,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SectionAccordion.tsx",
            lineNumber: 485,
            columnNumber: 11
        }, this);
        $[71] = T1;
        $[72] = t11;
        $[73] = t7;
        $[74] = t8;
        $[75] = t9;
        $[76] = t12;
    } else {
        t12 = $[76];
    }
    return t12;
}
_c = SectionAccordion;
function _SectionAccordionSectionSlidesMapSlideCardOnMiniQuizAnswer() {}
function _SectionAccordionSectionSlidesMap(num) {
    return slideContent[num];
}
var _c;
__turbopack_context__.k.register(_c, "SectionAccordion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/study/SlideCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SlideCard",
    ()=>SlideCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.mjs [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.mjs [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function SlideCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(56);
    if ($[0] !== "7a38a0cc535c8697641854ed0db5c7586ed488bdc87b8c7abfac9f9f05fe4053") {
        for(let $i = 0; $i < 56; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7a38a0cc535c8697641854ed0db5c7586ed488bdc87b8c7abfac9f9f05fe4053";
    }
    const { slide, isCompleted, onToggleComplete, onMiniQuizAnswer } = t0;
    const [showMiniQuiz, setShowMiniQuiz] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [miniQuizAnswered, setMiniQuizAnswered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [miniQuizCorrect, setMiniQuizCorrect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedOption, setSelectedOption] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] !== miniQuizAnswered) {
        t1 = ({
            "SlideCard[handleMiniQuizSelect]": (optionIndex)=>{
                if (!miniQuizAnswered) {
                    setSelectedOption(optionIndex);
                }
            }
        })["SlideCard[handleMiniQuizSelect]"];
        $[1] = miniQuizAnswered;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const handleMiniQuizSelect = t1;
    let t2;
    if ($[3] !== onMiniQuizAnswer || $[4] !== selectedOption || $[5] !== slide.miniQuiz) {
        t2 = ({
            "SlideCard[handleMiniQuizSubmit]": ()=>{
                if (slide.miniQuiz && selectedOption !== null) {
                    const correct = selectedOption === slide.miniQuiz.correct;
                    setMiniQuizAnswered(true);
                    setMiniQuizCorrect(correct);
                    onMiniQuizAnswer(correct);
                }
            }
        })["SlideCard[handleMiniQuizSubmit]"];
        $[3] = onMiniQuizAnswer;
        $[4] = selectedOption;
        $[5] = slide.miniQuiz;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    const handleMiniQuizSubmit = t2;
    const t3 = `transition-all ${isCompleted ? "border-success/30 bg-success/5" : ""}`;
    let t4;
    if ($[7] !== slide.emoji) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl",
            children: slide.emoji
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 86,
            columnNumber: 10
        }, this);
        $[7] = slide.emoji;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== slide.sectionTitle) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full",
            children: slide.sectionTitle
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 94,
            columnNumber: 10
        }, this);
        $[9] = slide.sectionTitle;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== slide.id) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "info",
            size: "sm",
            children: [
                "Слайд #",
                slide.id
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        $[11] = slide.id;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== isCompleted) {
        t7 = isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "success",
            size: "sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-3 h-3 mr-1",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/study/SlideCard.tsx",
                    lineNumber: 110,
                    columnNumber: 60
                }, this),
                "Дуусгагдсан"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 110,
            columnNumber: 25
        }, this);
        $[13] = isCompleted;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== t5 || $[16] !== t6 || $[17] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 mb-2",
            children: [
                t5,
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 118,
            columnNumber: 10
        }, this);
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] !== slide.title) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
            className: "text-xl",
            children: slide.title
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 128,
            columnNumber: 10
        }, this);
        $[19] = slide.title;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    let t10;
    if ($[21] !== t8 || $[22] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 min-w-0",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 136,
            columnNumber: 11
        }, this);
        $[21] = t8;
        $[22] = t9;
        $[23] = t10;
    } else {
        t10 = $[23];
    }
    const t11 = `w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isCompleted ? "bg-success text-white border-success" : "bg-gray-100 dark:bg-gray-800 text-gray-500 border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary"}`;
    const t12 = isCompleted ? "\u0414\u0443\u0443\u0441\u0433\u0430\u0433\u0434\u0441\u0430\u043D\u0433 \u0430\u0440ilgan" : "\u0414\u0443\u0443\u0441\u0433\u0430\u0433\u0434\u0441\u0430\u043D \u0433\u044D\u0436 \u0442\u044D\u043C\u0434\u044D\u0433\u043B\u044D\u0445";
    let t13;
    if ($[24] !== isCompleted) {
        t13 = isCompleted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
            className: "w-5 h-5",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 147,
            columnNumber: 25
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
            className: "w-5 h-5",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 147,
            columnNumber: 82
        }, this);
        $[24] = isCompleted;
        $[25] = t13;
    } else {
        t13 = $[25];
    }
    let t14;
    if ($[26] !== isCompleted || $[27] !== onToggleComplete || $[28] !== t11 || $[29] !== t12 || $[30] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onToggleComplete,
            className: t11,
            "aria-label": t12,
            "aria-pressed": isCompleted,
            children: t13
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        $[26] = isCompleted;
        $[27] = onToggleComplete;
        $[28] = t11;
        $[29] = t12;
        $[30] = t13;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] !== t10 || $[33] !== t14 || $[34] !== t4) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-4",
                children: [
                    t4,
                    t10,
                    t14
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SlideCard.tsx",
                lineNumber: 167,
                columnNumber: 23
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 167,
            columnNumber: 11
        }, this);
        $[32] = t10;
        $[33] = t14;
        $[34] = t4;
        $[35] = t15;
    } else {
        t15 = $[35];
    }
    let t16;
    if ($[36] !== slide.content) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "prose prose-gray dark:prose-invert max-w-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap",
                children: slide.content
            }, void 0, false, {
                fileName: "[project]/src/components/study/SlideCard.tsx",
                lineNumber: 177,
                columnNumber: 74
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[36] = slide.content;
        $[37] = t16;
    } else {
        t16 = $[37];
    }
    let t17;
    if ($[38] !== slide.keyPoints) {
        t17 = slide.keyPoints.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                    className: "font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                            className: "w-5 h-5 text-amber-500",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/study/SlideCard.tsx",
                            lineNumber: 185,
                            columnNumber: 240
                        }, this),
                        "Гол сэдэвүүд"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/study/SlideCard.tsx",
                    lineNumber: 185,
                    columnNumber: 148
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-2",
                    children: slide.keyPoints.map(_SlideCardSlideKeyPointsMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/study/SlideCard.tsx",
                    lineNumber: 185,
                    columnNumber: 318
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 185,
            columnNumber: 41
        }, this);
        $[38] = slide.keyPoints;
        $[39] = t17;
    } else {
        t17 = $[39];
    }
    let t18;
    if ($[40] !== handleMiniQuizSelect || $[41] !== handleMiniQuizSubmit || $[42] !== miniQuizAnswered || $[43] !== miniQuizCorrect || $[44] !== selectedOption || $[45] !== showMiniQuiz || $[46] !== slide.miniQuiz) {
        t18 = slide.miniQuiz && ((miniQuiz)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-gray-200 dark:border-gray-700 pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                className: "w-5 h-5 text-primary",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 193,
                                columnNumber: 202
                            }, this),
                            "Мөх шалгалт"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/study/SlideCard.tsx",
                        lineNumber: 193,
                        columnNumber: 110
                    }, this),
                    !showMiniQuiz ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "secondary",
                        onClick: {
                            "SlideCard[<anonymous> > <Button>.onClick]": ()=>setShowMiniQuiz(true)
                        }["SlideCard[<anonymous> > <Button>.onClick]"],
                        className: "w-full",
                        children: [
                            "Мөх асуултаа үзэх",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                className: "w-4 h-4 ml-2",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 195,
                                columnNumber: 91
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/study/SlideCard.tsx",
                        lineNumber: 193,
                        columnNumber: 299
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4 animate-fade-in",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed",
                                children: miniQuiz.question
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 195,
                                columnNumber: 205
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                role: "radiogroup",
                                "aria-label": "\u041C\u04E9\u0445 \u0430\u0441\u0443\u0443\u043B\u0442\u044B\u043D \u0445\u0430\u0440\u0438\u0443\u043B\u0442",
                                children: miniQuiz.options.map({
                                    "SlideCard[<anonymous> > miniQuiz.options.map()]": (option, idx_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: {
                                                "SlideCard[<anonymous> > miniQuiz.options.map() > <button>.onClick]": ()=>handleMiniQuizSelect(idx_0)
                                            }["SlideCard[<anonymous> > miniQuiz.options.map() > <button>.onClick]"],
                                            disabled: miniQuizAnswered,
                                            className: `w-full text-left p-4 rounded-xl border-2 transition-all ${miniQuizAnswered ? idx_0 === miniQuiz.correct ? "bg-green-50 dark:bg-green-900/20 border-green-400" : idx_0 === selectedOption ? "bg-red-50 dark:bg-red-900/20 border-red-400" : "bg-gray-50 dark:bg-gray-800 border-gray-200" : selectedOption === idx_0 ? "bg-primary/10 border-primary" : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50"}`,
                                            role: "radio",
                                            "aria-checked": selectedOption === idx_0,
                                            "aria-disabled": miniQuizAnswered,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `w-5 h-5 rounded-full border-2 flex items-center justify-center ${miniQuizAnswered ? idx_0 === miniQuiz.correct ? "border-green-500 bg-green-500" : idx_0 === selectedOption ? "border-red-500 bg-red-500" : "border-gray-300" : selectedOption === idx_0 ? "border-primary bg-primary" : "border-gray-300 dark:border-gray-600"}`,
                                                        children: [
                                                            miniQuizAnswered && idx_0 === miniQuiz.correct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                className: "w-3.5 h-3.5 text-white",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                                lineNumber: 198,
                                                                columnNumber: 1079
                                                            }, this),
                                                            miniQuizAnswered && idx_0 === selectedOption && idx_0 !== miniQuiz.correct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                                className: "w-3.5 h-3.5 text-white",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                                lineNumber: 198,
                                                                columnNumber: 1228
                                                            }, this),
                                                            selectedOption === idx_0 && !miniQuizAnswered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-3.5 h-3.5 rounded-full bg-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                                lineNumber: 198,
                                                                columnNumber: 1344
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/study/SlideCard.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 688
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-900 dark:text-gray-100",
                                                        children: option
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/study/SlideCard.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 1404
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                lineNumber: 198,
                                                columnNumber: 647
                                            }, this)
                                        }, idx_0, false, {
                                            fileName: "[project]/src/components/study/SlideCard.tsx",
                                            lineNumber: 196,
                                            columnNumber: 83
                                        }, this)
                                }["SlideCard[<anonymous> > miniQuiz.options.map()]"])
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 195,
                                columnNumber: 292
                            }, this),
                            miniQuizAnswered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `p-4 rounded-xl border-l-4 ${miniQuizCorrect ? "bg-green-50 dark:bg-green-900/20 border-green-500 text-green-800 dark:text-green-200" : "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-200"}`,
                                role: "alert",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${\n                        miniQuizCorrect ? 'bg-green-100' : 'bg-red-100'\n                      }",
                                            children: miniQuizCorrect ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                className: "w-5 h-5 text-green-600",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                lineNumber: 199,
                                                columnNumber: 584
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                className: "w-5 h-5 text-red-600",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                                lineNumber: 199,
                                                columnNumber: 656
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/study/SlideCard.tsx",
                                            lineNumber: 199,
                                            columnNumber: 377
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-semibold",
                                                    children: miniQuizCorrect ? "\u0417\u04E9\u0432! \uD83C\uDF89" : "\u0411\u0443\u0440\u0443\u0443"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/study/SlideCard.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 731
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm mt-1",
                                                    children: miniQuiz.explanation
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/study/SlideCard.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 853
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/study/SlideCard.tsx",
                                            lineNumber: 199,
                                            columnNumber: 726
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/study/SlideCard.tsx",
                                    lineNumber: 199,
                                    columnNumber: 337
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 199,
                                columnNumber: 92
                            }, this),
                            !miniQuizAnswered && selectedOption !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "primary",
                                onClick: handleMiniQuizSubmit,
                                className: "w-full",
                                children: "Хариулт баталгаажуулах"
                            }, void 0, false, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 199,
                                columnNumber: 975
                            }, this),
                            miniQuizAnswered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "ghost",
                                onClick: {
                                    "SlideCard[<anonymous> > <Button>.onClick]": ()=>{
                                        setShowMiniQuiz(false);
                                        setMiniQuizAnswered(false);
                                        setSelectedOption(null);
                                    }
                                }["SlideCard[<anonymous> > <Button>.onClick]"],
                                className: "w-full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                        className: "w-4 h-4 mr-2",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/study/SlideCard.tsx",
                                        lineNumber: 205,
                                        columnNumber: 76
                                    }, this),
                                    "Асуултыг нуух"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/study/SlideCard.tsx",
                                lineNumber: 199,
                                columnNumber: 1104
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/study/SlideCard.tsx",
                        lineNumber: 195,
                        columnNumber: 162
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/study/SlideCard.tsx",
                lineNumber: 193,
                columnNumber: 42
            }, this))(slide.miniQuiz);
        $[40] = handleMiniQuizSelect;
        $[41] = handleMiniQuizSubmit;
        $[42] = miniQuizAnswered;
        $[43] = miniQuizCorrect;
        $[44] = selectedOption;
        $[45] = showMiniQuiz;
        $[46] = slide.miniQuiz;
        $[47] = t18;
    } else {
        t18 = $[47];
    }
    let t19;
    if ($[48] !== t16 || $[49] !== t17 || $[50] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "space-y-6",
            children: [
                t16,
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 219,
            columnNumber: 11
        }, this);
        $[48] = t16;
        $[49] = t17;
        $[50] = t18;
        $[51] = t19;
    } else {
        t19 = $[51];
    }
    let t20;
    if ($[52] !== t15 || $[53] !== t19 || $[54] !== t3) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "lg",
            className: t3,
            children: [
                t15,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideCard.tsx",
            lineNumber: 229,
            columnNumber: 11
        }, this);
        $[52] = t15;
        $[53] = t19;
        $[54] = t3;
        $[55] = t20;
    } else {
        t20 = $[55];
    }
    return t20;
}
_s(SlideCard, "8ABochPd8M0JeQ5wdD7vgNN5w9s=");
_c = SlideCard;
function _SlideCardSlideKeyPointsMap(point, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                children: idx + 1
            }, void 0, false, {
                fileName: "[project]/src/components/study/SlideCard.tsx",
                lineNumber: 240,
                columnNumber: 100
            }, this),
            point
        ]
    }, idx, true, {
        fileName: "[project]/src/components/study/SlideCard.tsx",
        lineNumber: 240,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "SlideCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/study/SlideProgress.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SlideProgress",
    ()=>SlideProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
'use client';
;
;
function SlideProgress(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(27);
    if ($[0] !== "0d1e1afcfa1d16d3fbbe838955c921066247fb015f659200e39f08482ecf45dc") {
        for(let $i = 0; $i < 27; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0d1e1afcfa1d16d3fbbe838955c921066247fb015f659200e39f08482ecf45dc";
    }
    const { completed, total } = t0;
    let t1;
    if ($[1] !== completed || $[2] !== total) {
        t1 = total > 0 ? Math.round(completed / total * 100) : 0;
        $[1] = completed;
        $[2] = total;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const percent = t1;
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "50",
            cy: "50",
            r: "45",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "8",
            className: "text-gray-200 dark:text-gray-700"
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 33,
            columnNumber: 10
        }, this);
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const t3 = 283 - 283 * percent / 100;
    let t4;
    if ($[5] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-20 h-20 transform -rotate-90",
            viewBox: "0 0 100 100",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "50",
                    cy: "50",
                    r: "45",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "8",
                    strokeDasharray: 283,
                    strokeDashoffset: t3,
                    strokeLinecap: "round",
                    className: "text-primary transition-all duration-1000"
                }, void 0, false, {
                    fileName: "[project]/src/components/study/SlideProgress.tsx",
                    lineNumber: 41,
                    columnNumber: 84
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[5] = t3;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== percent) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
            children: [
                percent,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[7] = percent;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-gray-500 dark:text-gray-400",
            children: "боловсруулсан"
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== t5) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex flex-col items-center justify-center",
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[10] = t5;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== t4 || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-20 h-20 flex-shrink-0",
            children: [
                t4,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[12] = t4;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    let t9;
    if ($[15] !== completed || $[16] !== total) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
            children: [
                completed,
                " / ",
                total
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 81,
            columnNumber: 10
        }, this);
        $[15] = completed;
        $[16] = total;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-600 dark:text-gray-400",
            children: "Слайд дуусгасан"
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 90,
            columnNumber: 11
        }, this);
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    const t11 = `${percent}%`;
    let t12;
    if ($[19] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-full bg-primary rounded-full transition-all duration-500",
                style: {
                    width: t11
                }
            }, void 0, false, {
                fileName: "[project]/src/components/study/SlideProgress.tsx",
                lineNumber: 98,
                columnNumber: 95
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 98,
            columnNumber: 11
        }, this);
        $[19] = t11;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    let t13;
    if ($[21] !== t12 || $[22] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center sm:text-left",
            children: [
                t9,
                t10,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 108,
            columnNumber: 11
        }, this);
        $[21] = t12;
        $[22] = t9;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    let t14;
    if ($[24] !== t13 || $[25] !== t8) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4 w-full sm:w-auto",
            children: [
                t8,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/study/SlideProgress.tsx",
            lineNumber: 117,
            columnNumber: 11
        }, this);
        $[24] = t13;
        $[25] = t8;
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    return t14;
}
_c = SlideProgress;
var _c;
__turbopack_context__.k.register(_c, "SlideProgress");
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
}),"[project]/src/components/ui/Button.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
'use client';
;
;
;
const Button = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(21);
    if ($[0] !== "f97474821de88ec38124083f1ca41efe7d9d3a4097e67647586fa551a4f259e6") {
        for(let $i = 0; $i < 21; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f97474821de88ec38124083f1ca41efe7d9d3a4097e67647586fa551a4f259e6";
    }
    let children;
    let disabled;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[1] !== t0) {
        ({ children, variant: t1, size: t2, loading: t3, fullWidth: t4, disabled, className: t5, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = disabled;
        $[4] = props;
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
        $[8] = t4;
        $[9] = t5;
    } else {
        children = $[2];
        disabled = $[3];
        props = $[4];
        t1 = $[5];
        t2 = $[6];
        t3 = $[7];
        t4 = $[8];
        t5 = $[9];
    }
    const variant = t1 === undefined ? "primary" : t1;
    const size = t2 === undefined ? "md" : t2;
    const loading = t3 === undefined ? false : t3;
    const fullWidth = t4 === undefined ? false : t4;
    const className = t5 === undefined ? "" : t5;
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            primary: "bg-primary text-white hover:bg-primary-hover focus:ring-primary",
            secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600",
            outline: "border-2 border-primary text-primary hover:bg-primary-light focus:ring-primary dark:border-primary dark:text-primary",
            ghost: "text-primary hover:bg-primary-light focus:ring-primary dark:text-primary",
            danger: "bg-error text-white hover:bg-red-700 focus:ring-error"
        };
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    const variants = t6;
    let t7;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            sm: "px-2.5 py-1.5 text-xs sm:text-sm gap-1.5",
            md: "px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base gap-2",
            lg: "px-5 py-2.5 text-base sm:px-7 sm:py-3.5 sm:text-lg gap-2.5"
        };
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    const sizes = t7;
    const width = fullWidth ? "w-full" : "";
    const t8 = `${"inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"} ${variants[variant]} ${sizes[size]} ${width} ${className}`;
    const t9 = disabled || loading;
    let t10;
    if ($[12] !== loading) {
        t10 = loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "animate-spin h-4 w-4",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    className: "opacity-25",
                    cx: "12",
                    cy: "12",
                    r: "10",
                    stroke: "currentColor",
                    strokeWidth: "4"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Button.tsx",
                    lineNumber: 93,
                    columnNumber: 146
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "opacity-75",
                    fill: "currentColor",
                    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Button.tsx",
                    lineNumber: 93,
                    columnNumber: 240
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Button.tsx",
            lineNumber: 93,
            columnNumber: 22
        }, ("TURBOPACK compile-time value", void 0));
        $[12] = loading;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] !== children || $[15] !== props || $[16] !== ref || $[17] !== t10 || $[18] !== t8 || $[19] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            ref: ref,
            className: t8,
            disabled: t9,
            ...props,
            children: [
                t10,
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Button.tsx",
            lineNumber: 101,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[14] = children;
        $[15] = props;
        $[16] = ref;
        $[17] = t10;
        $[18] = t8;
        $[19] = t9;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    return t11;
});
_c1 = Button;
Button.displayName = 'Button';
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$forwardRef");
__turbopack_context__.k.register(_c1, "Button");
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
}),"[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProgressBar",
    ()=>ProgressBar,
    "ProgressRing",
    ()=>ProgressRing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
'use client';
;
;
const colors = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    info: 'bg-blue-500'
};
const sizes = {
    sm: 'h-1.5',
    md: 'h-3',
    lg: 'h-5'
};
const labelSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
};
function ProgressBar(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "9ff0aa2adb49ed6553a3683c1d2db0e1e0fbc5499cb0f60f9e05dd35606e55ee") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9ff0aa2adb49ed6553a3683c1d2db0e1e0fbc5499cb0f60f9e05dd35606e55ee";
    }
    const { value, max: t1, size: t2, showLabel: t3, label, color: t4, animated: t5, className: t6 } = t0;
    const max = t1 === undefined ? 100 : t1;
    const size = t2 === undefined ? "md" : t2;
    const showLabel = t3 === undefined ? false : t3;
    const color = t4 === undefined ? "primary" : t4;
    const animated = t5 === undefined ? false : t5;
    const className = t6 === undefined ? "" : t6;
    const percentage = Math.min(Math.max(value / max * 100, 0), 100);
    const t7 = `w-full ${className}`;
    let t8;
    if ($[1] !== label || $[2] !== percentage || $[3] !== showLabel || $[4] !== size) {
        t8 = (showLabel || label) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex justify-between mb-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: `font-medium ${labelSizes[size]}`,
                    children: label || `${Math.round(percentage)}%`
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/ProgressBar.tsx",
                    lineNumber: 59,
                    columnNumber: 77
                }, this),
                showLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: `${labelSizes[size]} text-gray-600 dark:text-gray-400`,
                    children: [
                        Math.round(percentage),
                        "%"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/ProgressBar.tsx",
                    lineNumber: 59,
                    columnNumber: 189
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 59,
            columnNumber: 34
        }, this);
        $[1] = label;
        $[2] = percentage;
        $[3] = showLabel;
        $[4] = size;
        $[5] = t8;
    } else {
        t8 = $[5];
    }
    const t9 = `relative w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${sizes[size]}`;
    let t10;
    if ($[6] !== percentage) {
        t10 = Math.round(percentage);
        $[6] = percentage;
        $[7] = t10;
    } else {
        t10 = $[7];
    }
    const t11 = label || "Progress";
    const t12 = `${colors[color]} h-full rounded-full transition-all duration-300 ease-out ${animated ? "animate-pulse" : ""}`;
    const t13 = `${percentage}%`;
    let t14;
    if ($[8] !== t13) {
        t14 = {
            width: t13
        };
        $[8] = t13;
        $[9] = t14;
    } else {
        t14 = $[9];
    }
    let t15;
    if ($[10] !== t12 || $[11] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t12,
            style: t14
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 92,
            columnNumber: 11
        }, this);
        $[10] = t12;
        $[11] = t14;
        $[12] = t15;
    } else {
        t15 = $[12];
    }
    let t16;
    if ($[13] !== t10 || $[14] !== t11 || $[15] !== t15 || $[16] !== t9) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            role: "progressbar",
            "aria-valuenow": t10,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-label": t11,
            children: t15
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 101,
            columnNumber: 11
        }, this);
        $[13] = t10;
        $[14] = t11;
        $[15] = t15;
        $[16] = t9;
        $[17] = t16;
    } else {
        t16 = $[17];
    }
    let t17;
    if ($[18] !== t16 || $[19] !== t7 || $[20] !== t8) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            children: [
                t8,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[18] = t16;
        $[19] = t7;
        $[20] = t8;
        $[21] = t17;
    } else {
        t17 = $[21];
    }
    return t17;
}
_c = ProgressBar;
function ProgressRing(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(31);
    if ($[0] !== "9ff0aa2adb49ed6553a3683c1d2db0e1e0fbc5499cb0f60f9e05dd35606e55ee") {
        for(let $i = 0; $i < 31; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9ff0aa2adb49ed6553a3683c1d2db0e1e0fbc5499cb0f60f9e05dd35606e55ee";
    }
    const { value, size: t1, strokeWidth: t2, color: t3, backgroundColor: t4, showValue: t5, className: t6 } = t0;
    const size = t1 === undefined ? 80 : t1;
    const strokeWidth = t2 === undefined ? 6 : t2;
    const color = t3 === undefined ? "primary" : t3;
    const backgroundColor = t4 === undefined ? "#e5e7eb" : t4;
    const showValue = t5 === undefined ? true : t5;
    const className = t6 === undefined ? "" : t6;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - value / 100 * circumference;
    let t7;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            primary: "#0d9488",
            success: "#16a34a",
            warning: "#f59e0b",
            error: "#dc2626",
            info: "#3b82f6"
        };
        $[1] = t7;
    } else {
        t7 = $[1];
    }
    const colors = t7;
    const t8 = `relative inline-flex items-center justify-center ${className}`;
    let t9;
    if ($[2] !== size) {
        t9 = {
            width: size,
            height: size
        };
        $[2] = size;
        $[3] = t9;
    } else {
        t9 = $[3];
    }
    const t10 = size / 2;
    const t11 = size / 2;
    let t12;
    if ($[4] !== backgroundColor || $[5] !== radius || $[6] !== strokeWidth || $[7] !== t10 || $[8] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: t10,
            cy: t11,
            r: radius,
            fill: "none",
            stroke: backgroundColor,
            strokeWidth: strokeWidth
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 189,
            columnNumber: 11
        }, this);
        $[4] = backgroundColor;
        $[5] = radius;
        $[6] = strokeWidth;
        $[7] = t10;
        $[8] = t11;
        $[9] = t12;
    } else {
        t12 = $[9];
    }
    const t13 = size / 2;
    const t14 = size / 2;
    const t15 = colors[color];
    let t16;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = {
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
        };
        $[10] = t16;
    } else {
        t16 = $[10];
    }
    let t17;
    if ($[11] !== circumference || $[12] !== offset || $[13] !== radius || $[14] !== strokeWidth || $[15] !== t13 || $[16] !== t14 || $[17] !== t15) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: t13,
            cy: t14,
            r: radius,
            fill: "none",
            stroke: t15,
            strokeWidth: strokeWidth,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            strokeLinecap: "round",
            className: "transition-all duration-500 ease-out",
            style: t16
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 213,
            columnNumber: 11
        }, this);
        $[11] = circumference;
        $[12] = offset;
        $[13] = radius;
        $[14] = strokeWidth;
        $[15] = t13;
        $[16] = t14;
        $[17] = t15;
        $[18] = t17;
    } else {
        t17 = $[18];
    }
    let t18;
    if ($[19] !== size || $[20] !== t12 || $[21] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: size,
            height: size,
            className: "transform -rotate-90",
            children: [
                t12,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[19] = size;
        $[20] = t12;
        $[21] = t17;
        $[22] = t18;
    } else {
        t18 = $[22];
    }
    let t19;
    if ($[23] !== showValue || $[24] !== value) {
        t19 = showValue && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute text-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block font-bold text-lg",
                children: [
                    Math.round(value),
                    "%"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ProgressBar.tsx",
                lineNumber: 237,
                columnNumber: 63
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 237,
            columnNumber: 24
        }, this);
        $[23] = showValue;
        $[24] = value;
        $[25] = t19;
    } else {
        t19 = $[25];
    }
    let t20;
    if ($[26] !== t18 || $[27] !== t19 || $[28] !== t8 || $[29] !== t9) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t8,
            style: t9,
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/ProgressBar.tsx",
            lineNumber: 246,
            columnNumber: 11
        }, this);
        $[26] = t18;
        $[27] = t19;
        $[28] = t8;
        $[29] = t9;
        $[30] = t20;
    } else {
        t20 = $[30];
    }
    return t20;
}
_c1 = ProgressRing;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProgressBar");
__turbopack_context__.k.register(_c1, "ProgressRing");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0k7iyy0bdgfjv._.js.map