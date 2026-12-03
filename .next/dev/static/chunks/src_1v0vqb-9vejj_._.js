(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/progress/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProgressPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useStorage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useBadges.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.mjs [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.mjs [app-client] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.mjs [app-client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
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
        questions: 5,
        slides: [
            1,
            2,
            3
        ]
    },
    {
        id: 'section2',
        title: '2. Аюулын газар',
        questions: 8,
        slides: [
            4,
            5,
            6,
            7,
            8
        ]
    },
    {
        id: 'section3',
        title: '3. Мэдээлэл ба мөнгө',
        questions: 4,
        slides: [
            9,
            10
        ]
    },
    {
        id: 'section4',
        title: '4. Таны хамгаалалт',
        questions: 8,
        slides: [
            11,
            12,
            13,
            14
        ]
    },
    {
        id: 'section5',
        title: '5. Хэцүү нөхцөл',
        questions: 5,
        slides: [
            15
        ]
    },
    {
        id: 'section6',
        title: '6. Эцсийн хэсэг',
        questions: 5,
        slides: [
            16
        ]
    }
];
const categoryColors = {
    primary: 'bg-primary text-white',
    success: 'bg-success text-white',
    accent: 'bg-accent text-white',
    warning: 'bg-warning text-white',
    info: 'bg-info text-white'
};
function ProgressPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(120);
    if ($[0] !== "d58e54dbef6513a5de6f80fe8e86338bd2b6d6fafeeb530301865000ff49a677") {
        for(let $i = 0; $i < 120; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d58e54dbef6513a5de6f80fe8e86338bd2b6d6fafeeb530301865000ff49a677";
    }
    const { storage, isLoaded } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"])();
    const { earnedBadges, allBadges, getProgress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBadges"])();
    let t0;
    if ($[1] !== getProgress) {
        t0 = getProgress();
        $[1] = getProgress;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    if ($[3] !== getProgress) {
        t1 = ({
            "ProgressPage[useEffect()]": ()=>{
                setProgress(getProgress());
            }
        })["ProgressPage[useEffect()]"];
        $[3] = getProgress;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    let t2;
    if ($[5] !== getProgress || $[6] !== storage) {
        t2 = [
            storage,
            getProgress
        ];
        $[5] = getProgress;
        $[6] = storage;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!isLoaded) {
        let t3;
        if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 101,
                    columnNumber: 75
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 101,
                columnNumber: 12
            }, this);
            $[8] = t3;
        } else {
            t3 = $[8];
        }
        return t3;
    }
    const userName = storage.userName || "\u0421\u0443\u0440\u0430\u0433\u0447";
    const completedSlides = storage.completedSlides.length;
    let t3;
    if ($[9] !== storage.sectionScores) {
        t3 = Object.values(storage.sectionScores).reduce(_ProgressPageAnonymous, 0);
        $[9] = storage.sectionScores;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    const totalAttempts = t3;
    let t4;
    if ($[11] !== storage.sectionScores) {
        t4 = Object.values(storage.sectionScores).map(_ProgressPageAnonymous2);
        $[11] = storage.sectionScores;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    const bestOverallScore = Math.max(0, ...t4);
    Object.values(storage.sectionScores).filter(_ProgressPageAnonymous3);
    let t10;
    let t11;
    let t12;
    let t13;
    let t14;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[13] !== allBadges || $[14] !== bestOverallScore || $[15] !== completedSlides || $[16] !== earnedBadges || $[17] !== progress.earned || $[18] !== storage.completedSlides || $[19] !== storage.finalScore || $[20] !== storage.sectionScores || $[21] !== totalAttempts || $[22] !== userName) {
        let t15;
        if ($[33] !== storage.completedSlides || $[34] !== storage.sectionScores) {
            t15 = ({
                "ProgressPage[sections.map()]": (section)=>{
                    const scoreData = storage.sectionScores[section.id];
                    const best = scoreData?.best || 0;
                    const attempts = scoreData?.attempts || 0;
                    const passed = best >= 70;
                    const completedSlideCount = section.slides.filter({
                        "ProgressPage[sections.map() > section.slides.filter()]": (s_2)=>storage.completedSlides.includes(s_2)
                    }["ProgressPage[sections.map() > section.slides.filter()]"]).length;
                    const slidePercent = Math.round(completedSlideCount / section.slides.length * 100);
                    const quizPercent = attempts > 0 ? best : 0;
                    return {
                        ...section,
                        best,
                        attempts,
                        passed,
                        completedSlides: completedSlideCount,
                        totalSlides: section.slides.length,
                        slidePercent,
                        quizPercent,
                        overallPercent: Math.round((slidePercent + quizPercent) / 2)
                    };
                }
            })["ProgressPage[sections.map()]"];
            $[33] = storage.completedSlides;
            $[34] = storage.sectionScores;
            $[35] = t15;
        } else {
            t15 = $[35];
        }
        const sectionProgress = sections.map(t15);
        const finalScore = storage.finalScore || null;
        t9 = "space-y-5 sm:space-y-8 animate-fade-in";
        let t16;
        if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                        className: "w-7 h-7 sm:w-8 sm:h-8 text-primary",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 177,
                        columnNumber: 126
                    }, this),
                    "Манай эрдэмтэн"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 177,
                columnNumber: 13
            }, this);
            $[36] = t16;
        } else {
            t16 = $[36];
        }
        let t17;
        if ($[37] !== userName) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t16,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-gray-400 mt-1",
                        children: [
                            userName,
                            " нэртэй сурагчийн сургалтын үр дүн, знагууд, статистик"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 184,
                        columnNumber: 23
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 184,
                columnNumber: 13
            }, this);
            $[37] = userName;
            $[38] = t17;
        } else {
            t17 = $[38];
        }
        let t18;
        if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "w-4 h-4 text-success",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 192,
                columnNumber: 13
            }, this);
            $[39] = t18;
        } else {
            t18 = $[39];
        }
        let t19;
        if ($[40] !== progress.earned) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex items-center gap-1",
                    children: [
                        t18,
                        progress.earned,
                        "/9 знаг"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 199,
                    columnNumber: 95
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 199,
                columnNumber: 13
            }, this);
            $[40] = progress.earned;
            $[41] = t19;
        } else {
            t19 = $[41];
        }
        if ($[42] !== t17 || $[43] !== t19) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                children: [
                    t17,
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 206,
                columnNumber: 13
            }, this);
            $[42] = t17;
            $[43] = t19;
            $[44] = t10;
        } else {
            t10 = $[44];
        }
        let t20;
        if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
            t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/20 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    className: "w-6 h-6 text-primary",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 215,
                    columnNumber: 120
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 215,
                columnNumber: 13
            }, this);
            $[45] = t20;
        } else {
            t20 = $[45];
        }
        let t21;
        if ($[46] !== completedSlides) {
            t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                children: [
                    completedSlides,
                    "/",
                    16
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 222,
                columnNumber: 13
            }, this);
            $[46] = completedSlides;
            $[47] = t21;
        } else {
            t21 = $[47];
        }
        let t22;
        if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
            t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Уншсан слайд"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 230,
                columnNumber: 13
            }, this);
            $[48] = t22;
        } else {
            t22 = $[48];
        }
        let t23;
        if ($[49] !== t21) {
            t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "flex items-center gap-4",
                    children: [
                        t20,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                t21,
                                t22
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 237,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 237,
                    columnNumber: 51
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 237,
                columnNumber: 13
            }, this);
            $[49] = t21;
            $[50] = t23;
        } else {
            t23 = $[50];
        }
        let t24;
        if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
            t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                    className: "w-6 h-6 text-green-500",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 245,
                    columnNumber: 118
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 245,
                columnNumber: 13
            }, this);
            $[51] = t24;
        } else {
            t24 = $[51];
        }
        let t25;
        if ($[52] !== bestOverallScore) {
            t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                children: [
                    bestOverallScore,
                    "%"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 252,
                columnNumber: 13
            }, this);
            $[52] = bestOverallScore;
            $[53] = t25;
        } else {
            t25 = $[53];
        }
        let t26;
        if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Хамгийн өндөр оноо"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 260,
                columnNumber: 13
            }, this);
            $[54] = t26;
        } else {
            t26 = $[54];
        }
        let t27;
        if ($[55] !== t25) {
            t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "flex items-center gap-4",
                    children: [
                        t24,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                t25,
                                t26
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 267,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 267,
                    columnNumber: 51
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 267,
                columnNumber: 13
            }, this);
            $[55] = t25;
            $[56] = t27;
        } else {
            t27 = $[56];
        }
        let t28;
        if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
            t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                    className: "w-6 h-6 text-amber-500",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 275,
                    columnNumber: 118
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 275,
                columnNumber: 13
            }, this);
            $[57] = t28;
        } else {
            t28 = $[57];
        }
        let t29;
        if ($[58] !== totalAttempts) {
            t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                children: totalAttempts
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 282,
                columnNumber: 13
            }, this);
            $[58] = totalAttempts;
            $[59] = t29;
        } else {
            t29 = $[59];
        }
        let t30;
        if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
            t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Викторины оролдлого"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 290,
                columnNumber: 13
            }, this);
            $[60] = t30;
        } else {
            t30 = $[60];
        }
        let t31;
        if ($[61] !== t29) {
            t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "flex items-center gap-4",
                    children: [
                        t28,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                t29,
                                t30
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 297,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 297,
                    columnNumber: 51
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 297,
                columnNumber: 13
            }, this);
            $[61] = t29;
            $[62] = t31;
        } else {
            t31 = $[62];
        }
        let t32;
        if ($[63] === Symbol.for("react.memo_cache_sentinel")) {
            t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/20 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                    className: "w-6 h-6 text-primary",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 305,
                    columnNumber: 120
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 305,
                columnNumber: 13
            }, this);
            $[63] = t32;
        } else {
            t32 = $[63];
        }
        let t33;
        if ($[64] !== progress.earned) {
            t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                children: [
                    progress.earned,
                    "/9"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 312,
                columnNumber: 13
            }, this);
            $[64] = progress.earned;
            $[65] = t33;
        } else {
            t33 = $[65];
        }
        let t34;
        if ($[66] === Symbol.for("react.memo_cache_sentinel")) {
            t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Авсан знаг"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 320,
                columnNumber: 13
            }, this);
            $[66] = t34;
        } else {
            t34 = $[66];
        }
        let t35;
        if ($[67] !== t33) {
            t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "flex items-center gap-4",
                    children: [
                        t32,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                t33,
                                t34
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 327,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 327,
                    columnNumber: 51
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 327,
                columnNumber: 13
            }, this);
            $[67] = t33;
            $[68] = t35;
        } else {
            t35 = $[68];
        }
        if ($[69] !== t23 || $[70] !== t27 || $[71] !== t31 || $[72] !== t35) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
                children: [
                    t23,
                    t27,
                    t31,
                    t35
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 334,
                columnNumber: 13
            }, this);
            $[69] = t23;
            $[70] = t27;
            $[71] = t31;
            $[72] = t35;
            $[73] = t11;
        } else {
            t11 = $[73];
        }
        let t36;
        if ($[74] === Symbol.for("react.memo_cache_sentinel")) {
            t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "section-rings",
                    className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                    children: "Сэдэвийн прогресс"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 345,
                    columnNumber: 69
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 345,
                columnNumber: 13
            }, this);
            $[74] = t36;
        } else {
            t36 = $[74];
        }
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            "aria-labelledby": "section-rings",
            children: [
                t36,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4",
                    children: sectionProgress.map(_ProgressPageSectionProgressMap)
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 350,
                    columnNumber: 57
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 350,
            columnNumber: 11
        }, this);
        if ($[75] !== finalScore) {
            t13 = finalScore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "final-score",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                    variant: "outlined",
                    padding: "lg",
                    className: "bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center sm:text-left",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2",
                                            children: "Хальгас викторин"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/progress/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 304
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 dark:text-gray-400",
                                            children: "Бүх 6 сэдэвтээс 15 асуулт. Сүүлийн үр дүн:"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/progress/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 397
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 352,
                                    columnNumber: 262
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-32 h-32",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-32 h-32 transform -rotate-90",
                                                    viewBox: "0 0 100 100",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "50",
                                                            cy: "50",
                                                            r: "45",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "8",
                                                            className: "text-gray-200 dark:text-gray-700"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/progress/page.tsx",
                                                            lineNumber: 352,
                                                            columnNumber: 644
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "50",
                                                            cy: "50",
                                                            r: "45",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "8",
                                                            strokeDasharray: 283,
                                                            strokeDashoffset: 283 - 283 * finalScore.percentage / 100,
                                                            strokeLinecap: "round",
                                                            className: `transition-all duration-1000 ${finalScore.percentage >= 80 ? "text-success" : finalScore.percentage >= 60 ? "text-warning" : "text-error"}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/progress/page.tsx",
                                                            lineNumber: 352,
                                                            columnNumber: 772
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/progress/page.tsx",
                                                    lineNumber: 352,
                                                    columnNumber: 574
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                                                        children: [
                                                            finalScore.percentage,
                                                            "%"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/progress/page.tsx",
                                                        lineNumber: 352,
                                                        columnNumber: 1184
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/progress/page.tsx",
                                                    lineNumber: 352,
                                                    columnNumber: 1117
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/progress/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 538
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: `text-2xl font-bold ${finalScore.percentage >= 80 ? "text-success" : finalScore.percentage >= 60 ? "text-warning" : "text-error"}`,
                                                    children: [
                                                        finalScore.score,
                                                        "/",
                                                        finalScore.total
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/progress/page.tsx",
                                                    lineNumber: 352,
                                                    columnNumber: 1313
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-600 dark:text-gray-400",
                                                    children: finalScore.percentage >= 80 ? "\uD83C\uDF89 \u0427\u0443\u0445\u0430\u043B \u0430\u043C\u0436\u0438\u043B\u0442!" : finalScore.percentage >= 60 ? "\u0421\u0430\u0439\u043D \u04AF\u0440 \u0434\u04AF\u043D!" : "\u0414\u0430\u0445\u0438\u043D \u0434\u0430\u0433\u0430\u043B\u0437\u0430\u0430\u0440\u0430\u0439"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/progress/page.tsx",
                                                    lineNumber: 352,
                                                    columnNumber: 1500
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/progress/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 1308
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 352,
                                    columnNumber: 497
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 352,
                            columnNumber: 178
                        }, this),
                        finalScore.sectionBreakdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
                            children: Object.entries(finalScore.sectionBreakdown).map(_ProgressPageAnonymous4)
                        }, void 0, false, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 352,
                            columnNumber: 1919
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 352,
                    columnNumber: 66
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 352,
                columnNumber: 27
            }, this);
            $[75] = finalScore;
            $[76] = t13;
        } else {
            t13 = $[76];
        }
        let t37;
        if ($[77] !== progress.earned) {
            t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "badges-grid",
                    className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
                    children: [
                        "Знагууд (",
                        progress.earned,
                        "/9)"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 360,
                    columnNumber: 69
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 360,
                columnNumber: 13
            }, this);
            $[77] = progress.earned;
            $[78] = t37;
        } else {
            t37 = $[78];
        }
        let t38;
        if ($[79] !== allBadges || $[80] !== earnedBadges) {
            let t39;
            if ($[82] !== earnedBadges) {
                t39 = ({
                    "ProgressPage[allBadges.map()]": (badge)=>{
                        const isEarned = earnedBadges.some({
                            "ProgressPage[allBadges.map() > earnedBadges.some()]": (b)=>b.id === badge.id
                        }["ProgressPage[allBadges.map() > earnedBadges.some()]"]);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BadgeCard"], {
                            badge: {
                                ...badge,
                                earned: isEarned
                            },
                            size: "md"
                        }, badge.id, false, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 375,
                            columnNumber: 20
                        }, this);
                    }
                })["ProgressPage[allBadges.map()]"];
                $[82] = earnedBadges;
                $[83] = t39;
            } else {
                t39 = $[83];
            }
            t38 = allBadges.map(t39);
            $[79] = allBadges;
            $[80] = earnedBadges;
            $[81] = t38;
        } else {
            t38 = $[81];
        }
        let t39;
        if ($[84] !== t38) {
            t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3",
                children: t38
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 395,
                columnNumber: 13
            }, this);
            $[84] = t38;
            $[85] = t39;
        } else {
            t39 = $[85];
        }
        let t40;
        if ($[86] === Symbol.for("react.memo_cache_sentinel")) {
            t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-medium text-gray-900 dark:text-gray-100 mb-3",
                children: "Знаг авч болох шалгуур:"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 403,
                columnNumber: 13
            }, this);
            $[86] = t40;
        } else {
            t40 = $[86];
        }
        let t41;
        if ($[87] === Symbol.for("react.memo_cache_sentinel")) {
            t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 410,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Эхлэл дуусгагч: 1-р сэдэв дуусгах"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 410,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 410,
                columnNumber: 13
            }, this);
            $[87] = t41;
        } else {
            t41 = $[87];
        }
        let t42;
        if ($[88] === Symbol.for("react.memo_cache_sentinel")) {
            t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 417,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Фишинг ньтэрч: 2-р сэдэв 100%"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 417,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 417,
                columnNumber: 13
            }, this);
            $[88] = t42;
        } else {
            t42 = $[88];
        }
        let t43;
        if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
            t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 424,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Нууц үгийн мастер: 4-р сэдэв 1-р асуулт 100%"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 424,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 424,
                columnNumber: 13
            }, this);
            $[89] = t43;
        } else {
            t43 = $[89];
        }
        let t44;
        if ($[90] === Symbol.for("react.memo_cache_sentinel")) {
            t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "4"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 431,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "VPN эрдэмтэн: 4-р сэдэв дуусгах"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 431,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 431,
                columnNumber: 13
            }, this);
            $[90] = t44;
        } else {
            t44 = $[90];
        }
        let t45;
        if ($[91] === Symbol.for("react.memo_cache_sentinel")) {
            t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "5"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 438,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Халгас алдарт: Хальгас викторин ≥80%"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 438,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 438,
                columnNumber: 13
            }, this);
            $[91] = t45;
        } else {
            t45 = $[91];
        }
        let t46;
        if ($[92] === Symbol.for("react.memo_cache_sentinel")) {
            t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "6"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 445,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: 'Гэр бүрийг заагч: "Өнөөдөр хийх нэг зүйл" дарах'
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 445,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 445,
                columnNumber: 13
            }, this);
            $[92] = t46;
        } else {
            t46 = $[92];
        }
        let t47;
        if ($[93] === Symbol.for("react.memo_cache_sentinel")) {
            t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "7"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 452,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Сургалт эрдэнэ: Бүх 16 слайд дуусгах"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 452,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 452,
                columnNumber: 13
            }, this);
            $[93] = t47;
        } else {
            t47 = $[93];
        }
        let t48;
        if ($[94] === Symbol.for("react.memo_cache_sentinel")) {
            t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                        children: "8"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 459,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-700 dark:text-gray-300",
                        children: "Хэрэгсэл хэрэглэгч: Бүх 3 хэрэгсэл ашиглах"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 459,
                        columnNumber: 220
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 459,
                columnNumber: 13
            }, this);
            $[94] = t48;
        } else {
            t48 = $[94];
        }
        let t49;
        if ($[95] === Symbol.for("react.memo_cache_sentinel")) {
            t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-6 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
                children: [
                    t40,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm",
                        children: [
                            t41,
                            t42,
                            t43,
                            t44,
                            t45,
                            t46,
                            t47,
                            t48,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold",
                                        children: "9"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 466,
                                        columnNumber: 330
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-700 dark:text-gray-300",
                                        children: "Товчоон эрдэмтэн: Бүх 12 үг үзэх"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 466,
                                        columnNumber: 455
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 466,
                                columnNumber: 248
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 466,
                        columnNumber: 130
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 466,
                columnNumber: 13
            }, this);
            $[95] = t49;
        } else {
            t49 = $[95];
        }
        if ($[96] !== t37 || $[97] !== t39) {
            t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "badges-grid",
                children: [
                    t37,
                    t39,
                    t49
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 472,
                columnNumber: 13
            }, this);
            $[96] = t37;
            $[97] = t39;
            $[98] = t14;
        } else {
            t14 = $[98];
        }
        t7 = "scores-detail";
        if ($[99] === Symbol.for("react.memo_cache_sentinel")) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "scores-detail",
                className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6",
                children: "Сэдэвийн үр дүн дэлгэрэнгүй"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 481,
                columnNumber: 12
            }, this);
            $[99] = t8;
        } else {
            t8 = $[99];
        }
        t5 = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4";
        t6 = sectionProgress.map(_ProgressPageSectionProgressMap2);
        $[13] = allBadges;
        $[14] = bestOverallScore;
        $[15] = completedSlides;
        $[16] = earnedBadges;
        $[17] = progress.earned;
        $[18] = storage.completedSlides;
        $[19] = storage.finalScore;
        $[20] = storage.sectionScores;
        $[21] = totalAttempts;
        $[22] = userName;
        $[23] = t10;
        $[24] = t11;
        $[25] = t12;
        $[26] = t13;
        $[27] = t14;
        $[28] = t5;
        $[29] = t6;
        $[30] = t7;
        $[31] = t8;
        $[32] = t9;
    } else {
        t10 = $[23];
        t11 = $[24];
        t12 = $[25];
        t13 = $[26];
        t14 = $[27];
        t5 = $[28];
        t6 = $[29];
        t7 = $[30];
        t8 = $[31];
        t9 = $[32];
    }
    let t15;
    if ($[100] !== t5 || $[101] !== t6) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t5,
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 522,
            columnNumber: 11
        }, this);
        $[100] = t5;
        $[101] = t6;
        $[102] = t15;
    } else {
        t15 = $[102];
    }
    let t16;
    if ($[103] !== t15 || $[104] !== t7 || $[105] !== t8) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            "aria-labelledby": t7,
            children: [
                t8,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 531,
            columnNumber: 11
        }, this);
        $[103] = t15;
        $[104] = t7;
        $[105] = t8;
        $[106] = t16;
    } else {
        t16 = $[106];
    }
    let t17;
    if ($[107] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            id: "activity",
            className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6",
            children: "Сүүлийн үеийн үйл ажиллагаа"
        }, void 0, false, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 541,
            columnNumber: 11
        }, this);
        $[107] = t17;
    } else {
        t17 = $[107];
    }
    let t18;
    if ($[108] !== storage.lastQuiz) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            "aria-labelledby": "activity",
            children: [
                t17,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                    variant: "outlined",
                    padding: "md",
                    children: storage.lastQuiz ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                    className: "w-6 h-6 text-primary",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 548,
                                    columnNumber: 298
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 548,
                                columnNumber: 197
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-medium text-gray-900 dark:text-gray-100",
                                        children: [
                                            "Сүүлийн викторин: ",
                                            storage.lastQuiz.section,
                                            " — ",
                                            storage.lastQuiz.score,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 548,
                                        columnNumber: 390
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: new Date(storage.lastQuiz.timestamp).toLocaleString("mn-MN")
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 548,
                                        columnNumber: 526
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 548,
                                columnNumber: 366
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 548,
                        columnNumber: 110
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-center text-gray-500 dark:text-gray-400 py-8",
                        children: "Хойш үйл ажиллагаа байхгүй. Викторин эхлүүлээрэй!"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 548,
                        columnNumber: 663
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 548,
                    columnNumber: 52
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 548,
            columnNumber: 11
        }, this);
        $[108] = storage.lastQuiz;
        $[109] = t18;
    } else {
        t18 = $[109];
    }
    let t19;
    if ($[110] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                        className: "w-4 h-4 text-primary",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 556,
                        columnNumber: 225
                    }, this),
                    "Бүх мэдээлэл (нэр, оноо, знагууд, уншсан слайд) зөвхөн таны төхөөрөмж дээр хадгалагдана."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 556,
                columnNumber: 118
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 556,
            columnNumber: 11
        }, this);
        $[110] = t19;
    } else {
        t19 = $[110];
    }
    let t20;
    if ($[111] !== t10 || $[112] !== t11 || $[113] !== t12 || $[114] !== t13 || $[115] !== t14 || $[116] !== t16 || $[117] !== t18 || $[118] !== t9) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            children: [
                t10,
                t11,
                t12,
                t13,
                t14,
                t16,
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 563,
            columnNumber: 11
        }, this);
        $[111] = t10;
        $[112] = t11;
        $[113] = t12;
        $[114] = t13;
        $[115] = t14;
        $[116] = t16;
        $[117] = t18;
        $[118] = t9;
        $[119] = t20;
    } else {
        t20 = $[119];
    }
    return t20;
}
_s(ProgressPage, "K46hHxxhewV7cAsOR0eYkH2qlwA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBadges"]
    ];
});
_c = ProgressPage;
function _ProgressPageSectionProgressMap2(section_2) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        variant: "outlined",
        padding: "md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between mb-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-gray-900 dark:text-gray-100",
                                children: section_2.title
                            }, void 0, false, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 127
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-600 dark:text-gray-400",
                                children: [
                                    section_2.questions,
                                    " асуулт, ",
                                    section_2.totalSlides,
                                    " слайд"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 212
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 579,
                        columnNumber: 122
                    }, this),
                    section_2.passed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                        variant: "success",
                        size: "sm",
                        children: "Сайн байна"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 579,
                        columnNumber: 358
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 579,
                columnNumber: 67
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-sm mb-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-600 dark:text-gray-400",
                                        children: "Слайд уншсан"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 579,
                                        columnNumber: 501
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-gray-900 dark:text-gray-100",
                                        children: [
                                            section_2.completedSlides,
                                            "/",
                                            section_2.totalSlides,
                                            " (",
                                            section_2.slidePercent,
                                            "%)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 579,
                                        columnNumber: 571
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 450
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                                value: section_2.slidePercent,
                                size: "sm",
                                showLabel: false,
                                color: "info"
                            }, void 0, false, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 724
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 579,
                        columnNumber: 445
                    }, this),
                    section_2.attempts > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-sm mb-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-600 dark:text-gray-400",
                                        children: "Викторин оноо"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 579,
                                        columnNumber: 900
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-gray-900 dark:text-gray-100",
                                        children: [
                                            section_2.best,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/progress/page.tsx",
                                        lineNumber: 579,
                                        columnNumber: 971
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 849
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                                value: section_2.best,
                                size: "sm",
                                showLabel: false,
                                color: section_2.passed ? "success" : "error"
                            }, void 0, false, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 1062
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-gray-500 dark:text-gray-400 mt-1",
                                children: [
                                    section_2.attempts,
                                    " оролдлого"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 579,
                                columnNumber: 1175
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 579,
                        columnNumber: 844
                    }, this),
                    section_2.attempts === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "secondary",
                        size: "sm",
                        fullWidth: true,
                        className: "mt-2",
                        children: "Викторин эхлэх"
                    }, void 0, false, {
                        fileName: "[project]/src/app/progress/page.tsx",
                        lineNumber: 579,
                        columnNumber: 1306
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 579,
                columnNumber: 418
            }, this)
        ]
    }, section_2.id, true, {
        fileName: "[project]/src/app/progress/page.tsx",
        lineNumber: 579,
        columnNumber: 10
    }, this);
}
function _ProgressPageAnonymous4(t0) {
    const [sectionId, data] = t0;
    const section_1 = sections.find({
        "ProgressPage[(anonymous)() > sections.find()]": (s_3)=>s_3.id === sectionId
    }["ProgressPage[(anonymous)() > sections.find()]"]);
    const percent = data.total > 0 ? Math.round(data.correct / data.total * 100) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-center p-3 rounded-lg bg-white/50 dark:bg-gray-800/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-medium text-gray-600 dark:text-gray-400 mb-1",
                children: section_1?.title || sectionId
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 587,
                columnNumber: 102
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-lg font-bold text-gray-900 dark:text-gray-100",
                children: [
                    data.correct,
                    "/",
                    data.total
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 587,
                columnNumber: 210
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                value: percent,
                size: "sm",
                showLabel: false,
                color: percent >= 70 ? "success" : "error",
                className: "mt-1"
            }, void 0, false, {
                fileName: "[project]/src/app/progress/page.tsx",
                lineNumber: 587,
                columnNumber: 307
            }, this)
        ]
    }, sectionId, true, {
        fileName: "[project]/src/app/progress/page.tsx",
        lineNumber: 587,
        columnNumber: 10
    }, this);
}
function _ProgressPageSectionProgressMap(section_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        variant: "outlined",
        padding: "md",
        className: "text-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "space-y-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-24 h-24 mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "w-24 h-24 transform -rotate-90",
                            viewBox: "0 0 100 100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "50",
                                    cy: "50",
                                    r: "45",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "8",
                                    className: "text-gray-200 dark:text-gray-700"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 590,
                                    columnNumber: 240
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "50",
                                    cy: "50",
                                    r: "45",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "8",
                                    strokeDasharray: 283,
                                    strokeDashoffset: 283 - 283 * section_0.overallPercent / 100,
                                    strokeLinecap: "round",
                                    className: `transition-all duration-1000 ${section_0.passed ? "text-success" : section_0.overallPercent > 0 ? "text-primary" : "text-gray-300 dark:text-gray-600"}`,
                                    style: {
                                        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 590,
                                    columnNumber: 368
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 590,
                            columnNumber: 170
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xl font-bold text-gray-900 dark:text-gray-100",
                                children: [
                                    section_0.overallPercent,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/progress/page.tsx",
                                lineNumber: 592,
                                columnNumber: 89
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 592,
                            columnNumber: 22
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 590,
                    columnNumber: 126
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                    className: "font-semibold text-gray-900 dark:text-gray-100 text-sm",
                    children: section_0.title
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 592,
                    columnNumber: 204
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                    className: "w-3 h-3",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 592,
                                    columnNumber: 436
                                }, this),
                                section_0.completedSlides,
                                "/",
                                section_0.totalSlides
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 592,
                            columnNumber: 394
                        }, this),
                        section_0.attempts > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                    className: "w-3 h-3",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/progress/page.tsx",
                                    lineNumber: 592,
                                    columnNumber: 614
                                }, this),
                                section_0.best,
                                "%"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/progress/page.tsx",
                            lineNumber: 592,
                            columnNumber: 572
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 592,
                    columnNumber: 297
                }, this),
                section_0.passed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                    variant: "success",
                    size: "sm",
                    children: "Сайн байна"
                }, void 0, false, {
                    fileName: "[project]/src/app/progress/page.tsx",
                    lineNumber: 592,
                    columnNumber: 715
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/progress/page.tsx",
            lineNumber: 590,
            columnNumber: 91
        }, this)
    }, section_0.id, false, {
        fileName: "[project]/src/app/progress/page.tsx",
        lineNumber: 590,
        columnNumber: 10
    }, this);
}
function _ProgressPageAnonymous3(s_1) {
    return s_1.best >= 70;
}
function _ProgressPageAnonymous2(s_0) {
    return s_0.best;
}
function _ProgressPageAnonymous(sum, s) {
    return sum + s.attempts;
}
var _c;
__turbopack_context__.k.register(_c, "ProgressPage");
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
}),"[project]/src/data/badges.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BADGES",
    ()=>BADGES,
    "checkBadgeCriteria",
    ()=>checkBadgeCriteria,
    "getEarnedBadges",
    ()=>getEarnedBadges,
    "getLockedBadges",
    ()=>getLockedBadges
]);
// Badge definitions and logic
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/constants.ts [app-client] (ecmascript)");
;
const BADGES = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BADGE_DEFINITIONS"].map(_c = (b)=>({
        id: b.id,
        name: b.name,
        description: b.description,
        icon: b.icon,
        criteria: b.criteria
    }));
_c1 = BADGES;
function checkBadgeCriteria(badge, storage) {
    const { criteria } = badge;
    switch(criteria.type){
        case 'section_complete':
            return !!storage.sectionScores[criteria.section]?.attempts;
        case 'perfect_score':
            return storage.sectionScores[criteria.section]?.best === 100;
        case 'question_correct':
            const sectionScores = storage.sectionScores;
            for (const section of Object.values(sectionScores)){
                if (!section.missed.includes(criteria.questionId)) {
                    return true;
                }
            }
            return false;
        case 'final_score':
            return storage.lastQuiz?.section === 'final' && storage.lastQuiz.score >= criteria.minScore;
        case 'action':
            // This is checked at the time of action (e.g., sharing daily tip)
            return storage.badges.includes(badge.id);
        case 'all_slides_complete':
            return storage.completedSlides.length >= 16;
        case 'all_tools_used':
            return storage.toolsUsed ? Object.values(storage.toolsUsed).every((v)=>v) : false;
        case 'all_terms_viewed':
            return storage.termsViewed ? storage.termsViewed.length >= 12 : false;
        default:
            return false;
    }
}
function getEarnedBadges(storage) {
    return BADGES.filter((badge)=>checkBadgeCriteria(badge, storage)).map((badge)=>({
            ...badge,
            earned: true
        }));
}
function getLockedBadges(storage) {
    return BADGES.filter((badge)=>!checkBadgeCriteria(badge, storage)).map((badge)=>({
            ...badge,
            earned: false
        }));
}
var _c, _c1;
__turbopack_context__.k.register(_c, "BADGES$BADGE_DEFINITIONS.map");
__turbopack_context__.k.register(_c1, "BADGES");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/hooks/useBadges.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useBadges",
    ()=>useBadges
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useStorage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/badges.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
// Badge checking and awarding hook
'use client';
;
;
;
function useBadges() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "d3bfa57f50d4ed9d788fb5e6db44e834e716bac9ed3c33d0a3063f1e3e1867ac") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d3bfa57f50d4ed9d788fb5e6db44e834e716bac9ed3c33d0a3063f1e3e1867ac";
    }
    const { storage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"])();
    let t0;
    if ($[1] !== storage) {
        t0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getEarnedBadges"])(storage);
        $[1] = storage;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const earnedBadges = t0;
    let t1;
    if ($[3] !== storage) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLockedBadges"])(storage);
        $[3] = storage;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const lockedBadges = t1;
    let t2;
    if ($[5] !== earnedBadges || $[6] !== lockedBadges) {
        t2 = [
            ...earnedBadges,
            ...lockedBadges
        ];
        $[5] = earnedBadges;
        $[6] = lockedBadges;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    const allBadges = t2;
    let t3;
    if ($[8] !== lockedBadges || $[9] !== storage) {
        t3 = ({
            "useBadges[checkAndAwardBadges]": (checkTypes)=>{
                const newlyEarned = [];
                lockedBadges.forEach({
                    "useBadges[checkAndAwardBadges > lockedBadges.forEach()]": (badge)=>{
                        if (checkTypes.some({
                            "useBadges[checkAndAwardBadges > lockedBadges.forEach() > checkTypes.some()]": (t)=>badge.criteria.type === t
                        }["useBadges[checkAndAwardBadges > lockedBadges.forEach() > checkTypes.some()]"]) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkBadgeCriteria"])(badge, storage)) {
                            newlyEarned.push(badge);
                        }
                    }
                }["useBadges[checkAndAwardBadges > lockedBadges.forEach()]"]);
                return newlyEarned;
            }
        })["useBadges[checkAndAwardBadges]"];
        $[8] = lockedBadges;
        $[9] = storage;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    const checkAndAwardBadges = t3;
    let t4;
    if ($[11] !== allBadges) {
        t4 = ({
            "useBadges[getBadgeById]": (id)=>allBadges.find({
                    "useBadges[getBadgeById > allBadges.find()]": (b)=>b.id === id
                }["useBadges[getBadgeById > allBadges.find()]"])
        })["useBadges[getBadgeById]"];
        $[11] = allBadges;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    const getBadgeById = t4;
    let t5;
    if ($[13] !== earnedBadges) {
        t5 = ({
            "useBadges[isBadgeEarned]": (id_0)=>earnedBadges.some({
                    "useBadges[isBadgeEarned > earnedBadges.some()]": (b_0)=>b_0.id === id_0
                }["useBadges[isBadgeEarned > earnedBadges.some()]"])
        })["useBadges[isBadgeEarned]"];
        $[13] = earnedBadges;
        $[14] = t5;
    } else {
        t5 = $[14];
    }
    const isBadgeEarned = t5;
    let t6;
    if ($[15] !== allBadges || $[16] !== earnedBadges) {
        t6 = ({
            "useBadges[getProgress]": ()=>({
                    earned: earnedBadges.length,
                    total: allBadges.length,
                    percentage: allBadges.length > 0 ? Math.round(earnedBadges.length / allBadges.length * 100) : 0
                })
        })["useBadges[getProgress]"];
        $[15] = allBadges;
        $[16] = earnedBadges;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    const getProgress = t6;
    let t7;
    if ($[18] !== allBadges || $[19] !== checkAndAwardBadges || $[20] !== earnedBadges || $[21] !== getBadgeById || $[22] !== getProgress || $[23] !== isBadgeEarned || $[24] !== lockedBadges) {
        t7 = {
            allBadges,
            earnedBadges,
            lockedBadges,
            checkAndAwardBadges,
            getBadgeById,
            isBadgeEarned,
            getProgress
        };
        $[18] = allBadges;
        $[19] = checkAndAwardBadges;
        $[20] = earnedBadges;
        $[21] = getBadgeById;
        $[22] = getProgress;
        $[23] = isBadgeEarned;
        $[24] = lockedBadges;
        $[25] = t7;
    } else {
        t7 = $[25];
    }
    return t7;
}
_s(useBadges, "U+8T1jOZsmpPs5RoAaUPWcQn9MU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"]
    ];
});
function _temp(badgeId) {}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1v0vqb-9vejj_._.js.map