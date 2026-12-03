(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/quiz/[section]/SectionQuizClient.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SectionQuizClient",
    ()=>SectionQuizClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useQuiz$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useQuiz.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useStorage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useBadges.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuizHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/QuizHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuestionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/QuestionCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuizNavigation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/QuizNavigation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$ResultsSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/ResultsSummary.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertCircle>");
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
;
;
;
;
const sectionInfo = {
    section1: {
        title: '1. Эхлэл',
        totalQuestions: 5,
        topics: [
            'Нууцлал',
            'Хувийн мэдээлэл',
            'Дижитал мөр'
        ]
    },
    section2: {
        title: '2. Аюулын газар',
        totalQuestions: 8,
        topics: [
            'Фишинг',
            'Вирус',
            'Хяналт',
            'Онлайн танихгүй хүмүүс'
        ]
    },
    section3: {
        title: '3. Мэдээлэл ба мөнгө',
        totalQuestions: 4,
        topics: [
            'Мэдээлэл худалдаачид'
        ]
    },
    section4: {
        title: '4. Таны хамгаалалт',
        totalQuestions: 8,
        topics: [
            'Хүчтэй нууц үг',
            '2FA',
            'VPN'
        ]
    },
    section5: {
        title: '5. Хэцүү нөхцөл',
        totalQuestions: 5,
        topics: [
            'Зураг/чат тарагдал',
            'Хакердуулсан'
        ]
    },
    section6: {
        title: '6. Эцсийн хэсэг',
        totalQuestions: 5,
        topics: [
            '5 гол дүрэм',
            'Өнөөдөр хийх зүйл',
            'Тусламж'
        ]
    }
};
function SectionQuizContent(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(83);
    if ($[0] !== "2682b7cd8cc37012f2151a576b17e57e678cd9e106dcda54e8fcfc9f8cbce8db") {
        for(let $i = 0; $i < 83; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2682b7cd8cc37012f2151a576b17e57e678cd9e106dcda54e8fcfc9f8cbce8db";
    }
    const { sectionId } = t0;
    const info = sectionInfo[sectionId];
    const { loadQuestions, questions, currentIndex, answers, isSubmitted, showFeedback, missedOnly, goToNext, goToPrevious, submitQuiz, retryMissed, resetQuiz, setAnswer, score, total, percentage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useQuiz$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuiz"])();
    const { storage, updateSectionScore, isLoaded: storageLoaded } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"])();
    const { checkAndAwardBadges } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBadges"])();
    const [questionsLoaded, setQuestionsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showResults, setShowResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showRetryMissed, setShowRetryMissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] !== loadQuestions || $[2] !== sectionId) {
        t1 = ({
            "SectionQuizContent[useEffect()]": ()=>{
                const initQuiz = {
                    "SectionQuizContent[useEffect() > initQuiz]": async ()=>{
                        await loadQuestions(sectionId);
                        setQuestionsLoaded(true);
                    }
                }["SectionQuizContent[useEffect() > initQuiz]"];
                initQuiz();
            }
        })["SectionQuizContent[useEffect()]"];
        t2 = [
            sectionId,
            loadQuestions
        ];
        $[1] = loadQuestions;
        $[2] = sectionId;
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!storageLoaded || !questionsLoaded) {
        let t3;
        if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"
                }, void 0, false, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 124,
                    columnNumber: 75
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 124,
                columnNumber: 12
            }, this);
            $[5] = t3;
        } else {
            t3 = $[5];
        }
        return t3;
    }
    if (!info) {
        let t3;
        let t4;
        let t5;
        if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                className: "w-12 h-12 text-error mx-auto mb-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 136,
                columnNumber: 12
            }, this);
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2",
                children: "Сэдэв олдсонгүй"
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 137,
                columnNumber: 12
            }, this);
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-600 dark:text-gray-400 mb-6",
                children: "Таны сонгосон сэдэв олдсонгүй эсвэл буруу URL байна."
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 138,
                columnNumber: 12
            }, this);
            $[6] = t3;
            $[7] = t4;
            $[8] = t5;
        } else {
            t3 = $[6];
            t4 = $[7];
            t5 = $[8];
        }
        let t6;
        if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                    variant: "outlined",
                    padding: "lg",
                    className: "text-center max-w-md",
                    children: [
                        t3,
                        t4,
                        t5,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/quiz",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "primary",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        className: "w-4 h-4 mr-2",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                                        lineNumber: 149,
                                        columnNumber: 203
                                    }, this),
                                    "Шалгууруудын жагсаалт"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                                lineNumber: 149,
                                columnNumber: 177
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                            lineNumber: 149,
                            columnNumber: 158
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 149,
                    columnNumber: 75
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 149,
                columnNumber: 12
            }, this);
            $[9] = t6;
        } else {
            t6 = $[9];
        }
        return t6;
    }
    let t3;
    if ($[10] !== checkAndAwardBadges || $[11] !== sectionId || $[12] !== submitQuiz || $[13] !== updateSectionScore) {
        t3 = ({
            "SectionQuizContent[handleSubmit]": async ()=>{
                const result = submitQuiz();
                if (result) {
                    await updateSectionScore(sectionId, result.percentage, result.missedQuestionIds);
                    await checkAndAwardBadges([
                        "section_complete",
                        "perfect_score",
                        "question_correct"
                    ]);
                }
                setShowResults(true);
            }
        })["SectionQuizContent[handleSubmit]"];
        $[10] = checkAndAwardBadges;
        $[11] = sectionId;
        $[12] = submitQuiz;
        $[13] = updateSectionScore;
        $[14] = t3;
    } else {
        t3 = $[14];
    }
    const handleSubmit = t3;
    let t4;
    if ($[15] !== retryMissed) {
        t4 = ({
            "SectionQuizContent[handleRetryMissed]": ()=>{
                retryMissed();
                setShowRetryMissed(true);
                setShowResults(false);
            }
        })["SectionQuizContent[handleRetryMissed]"];
        $[15] = retryMissed;
        $[16] = t4;
    } else {
        t4 = $[16];
    }
    const handleRetryMissed = t4;
    let t5;
    if ($[17] !== resetQuiz) {
        t5 = ({
            "SectionQuizContent[handleRetryAll]": ()=>{
                resetQuiz();
                setShowResults(false);
                setShowRetryMissed(false);
            }
        })["SectionQuizContent[handleRetryAll]"];
        $[17] = resetQuiz;
        $[18] = t5;
    } else {
        t5 = $[18];
    }
    const handleRetryAll = t5;
    const progress = (currentIndex + 1) / questions.length * 100;
    if (showResults) {
        let t6;
        if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/quiz",
                    className: "flex items-center gap-2 text-primary hover:underline",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "w-4 h-4",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                            lineNumber: 211,
                            columnNumber: 147
                        }, this),
                        "Шалгууруудын жагсаалт"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 211,
                    columnNumber: 63
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 211,
                columnNumber: 12
            }, this);
            $[19] = t6;
        } else {
            t6 = $[19];
        }
        let t7;
        if ($[20] !== answers || $[21] !== handleRetryAll || $[22] !== handleRetryMissed || $[23] !== info.title || $[24] !== percentage || $[25] !== questions || $[26] !== score || $[27] !== sectionId || $[28] !== showRetryMissed || $[29] !== total) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$ResultsSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResultsSummary"], {
                sectionId: sectionId,
                sectionTitle: info.title,
                score: score,
                total: total,
                percentage: percentage,
                answers: answers,
                questions: questions,
                onRetryMissed: handleRetryMissed,
                onRetryAll: handleRetryAll,
                onBackToList: handleRetryAll,
                missedOnly: showRetryMissed
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 218,
                columnNumber: 12
            }, this);
            $[20] = answers;
            $[21] = handleRetryAll;
            $[22] = handleRetryMissed;
            $[23] = info.title;
            $[24] = percentage;
            $[25] = questions;
            $[26] = score;
            $[27] = sectionId;
            $[28] = showRetryMissed;
            $[29] = total;
            $[30] = t7;
        } else {
            t7 = $[30];
        }
        let t8;
        if ($[31] !== storage.badges.length) {
            t8 = storage.badges.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                variant: "outlined",
                padding: "md",
                className: "bg-success/5 border-success/20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                            className: "w-6 h-6 text-success flex-shrink-0",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                            lineNumber: 235,
                            columnNumber: 163
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium text-gray-900 dark:text-gray-100",
                                    children: "Шинэ знаг авлаа!"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                                    lineNumber: 235,
                                    columnNumber: 249
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-600 dark:text-gray-400",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/progress",
                                        className: "text-primary hover:underline",
                                        children: "Манай эрдэмтэн хэсэгт ороод үзнэ үү."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                                        lineNumber: 235,
                                        columnNumber: 385
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                                    lineNumber: 235,
                                    columnNumber: 329
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                            lineNumber: 235,
                            columnNumber: 244
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 235,
                    columnNumber: 122
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 235,
                columnNumber: 41
            }, this);
            $[31] = storage.badges.length;
            $[32] = t8;
        } else {
            t8 = $[32];
        }
        let t9;
        if ($[33] !== t7 || $[34] !== t8) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4 sm:space-y-6 animate-fade-in",
                children: [
                    t6,
                    t7,
                    t8
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 243,
                columnNumber: 12
            }, this);
            $[33] = t7;
            $[34] = t8;
            $[35] = t9;
        } else {
            t9 = $[35];
        }
        return t9;
    }
    let t6;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/quiz",
            className: "flex items-center gap-2 text-primary hover:underline",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 254,
                    columnNumber: 94
                }, this),
                "Шалгууруудын жагсаалт"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 254,
            columnNumber: 10
        }, this);
        $[36] = t6;
    } else {
        t6 = $[36];
    }
    let t7;
    if ($[37] !== info.totalQuestions) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "info",
            size: "sm",
            children: [
                info.totalQuestions,
                " асуулт"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 261,
            columnNumber: 10
        }, this);
        $[37] = info.totalQuestions;
        $[38] = t7;
    } else {
        t7 = $[38];
    }
    let t8;
    if ($[39] !== missedOnly || $[40] !== questions.length) {
        t8 = missedOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "warning",
            size: "sm",
            children: [
                "Алдаатай асуултууд (",
                questions.length,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 269,
            columnNumber: 24
        }, this);
        $[39] = missedOnly;
        $[40] = questions.length;
        $[41] = t8;
    } else {
        t8 = $[41];
    }
    let t9;
    if ($[42] !== t7 || $[43] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between",
            children: [
                t6,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        t7,
                        t8
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 278,
                    columnNumber: 65
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 278,
            columnNumber: 10
        }, this);
        $[42] = t7;
        $[43] = t8;
        $[44] = t9;
    } else {
        t9 = $[44];
    }
    const t10 = currentIndex + 1;
    const t11 = isSubmitted ? score : undefined;
    let t12;
    if ($[45] !== info.title || $[46] !== progress || $[47] !== questions.length || $[48] !== t10 || $[49] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuizHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuizHeader"], {
            sectionTitle: info.title,
            currentQuestion: t10,
            totalQuestions: questions.length,
            progress: progress,
            score: t11
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 289,
            columnNumber: 11
        }, this);
        $[45] = info.title;
        $[46] = progress;
        $[47] = questions.length;
        $[48] = t10;
        $[49] = t11;
        $[50] = t12;
    } else {
        t12 = $[50];
    }
    const t13 = questions[currentIndex];
    const t14 = answers[currentIndex];
    let t15;
    if ($[51] !== currentIndex || $[52] !== setAnswer) {
        t15 = ({
            "SectionQuizContent[<QuestionCard>.onAnswerChange]": (answer)=>setAnswer(currentIndex, answer)
        })["SectionQuizContent[<QuestionCard>.onAnswerChange]"];
        $[51] = currentIndex;
        $[52] = setAnswer;
        $[53] = t15;
    } else {
        t15 = $[53];
    }
    const t16 = currentIndex + 1;
    let t17;
    if ($[54] !== isSubmitted || $[55] !== showFeedback || $[56] !== t13 || $[57] !== t14 || $[58] !== t15 || $[59] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuestionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuestionCard"], {
            question: t13,
            userAnswer: t14,
            onAnswerChange: t15,
            showFeedback: showFeedback,
            isSubmitted: isSubmitted,
            questionNumber: t16
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 315,
            columnNumber: 11
        }, this);
        $[54] = isSubmitted;
        $[55] = showFeedback;
        $[56] = t13;
        $[57] = t14;
        $[58] = t15;
        $[59] = t16;
        $[60] = t17;
    } else {
        t17 = $[60];
    }
    const t18 = answers[currentIndex];
    let t19;
    if ($[61] !== currentIndex || $[62] !== goToNext || $[63] !== goToPrevious || $[64] !== handleSubmit || $[65] !== isSubmitted || $[66] !== missedOnly || $[67] !== questions.length || $[68] !== showFeedback || $[69] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$QuizNavigation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuizNavigation"], {
            currentIndex: currentIndex,
            totalQuestions: questions.length,
            userAnswer: t18,
            isSubmitted: isSubmitted,
            showFeedback: showFeedback,
            onPrevious: goToPrevious,
            onNext: goToNext,
            onSubmit: handleSubmit,
            missedOnly: missedOnly
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 329,
            columnNumber: 11
        }, this);
        $[61] = currentIndex;
        $[62] = goToNext;
        $[63] = goToPrevious;
        $[64] = handleSubmit;
        $[65] = isSubmitted;
        $[66] = missedOnly;
        $[67] = questions.length;
        $[68] = showFeedback;
        $[69] = t18;
        $[70] = t19;
    } else {
        t19 = $[70];
    }
    let t20;
    if ($[71] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm font-medium text-gray-900 dark:text-gray-100 mb-2",
            children: "Энд дурдсан сэдэвүүд:"
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 345,
            columnNumber: 11
        }, this);
        $[71] = t20;
    } else {
        t20 = $[71];
    }
    let t21;
    if ($[72] !== info.topics) {
        t21 = info.topics.map(_SectionQuizContentInfoTopicsMap);
        $[72] = info.topics;
        $[73] = t21;
    } else {
        t21 = $[73];
    }
    let t22;
    if ($[74] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "md",
            className: "bg-gray-50 dark:bg-gray-800/50",
            children: [
                t20,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-1.5",
                    children: t21
                }, void 0, false, {
                    fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                    lineNumber: 360,
                    columnNumber: 97
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 360,
            columnNumber: 11
        }, this);
        $[74] = t21;
        $[75] = t22;
    } else {
        t22 = $[75];
    }
    let t23;
    if ($[76] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-center text-xs text-gray-500 dark:text-gray-400",
            children: "Асуултууд санамсаргүй эрэмбэлэгдэнэ. Үр дүн localStorage-д хадгалагдана."
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 368,
            columnNumber: 11
        }, this);
        $[76] = t23;
    } else {
        t23 = $[76];
    }
    let t24;
    if ($[77] !== t12 || $[78] !== t17 || $[79] !== t19 || $[80] !== t22 || $[81] !== t9) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4 sm:space-y-6 animate-fade-in",
            children: [
                t9,
                t12,
                t17,
                t19,
                t22,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 375,
            columnNumber: 11
        }, this);
        $[77] = t12;
        $[78] = t17;
        $[79] = t19;
        $[80] = t22;
        $[81] = t9;
        $[82] = t24;
    } else {
        t24 = $[82];
    }
    return t24;
}
_s(SectionQuizContent, "7uI11Q4Xbi6fZrTUnYt+xyyiLBw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useQuiz$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuiz"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useBadges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBadges"]
    ];
});
_c = SectionQuizContent;
function _SectionQuizContentInfoTopicsMap(topic) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "px-2 py-1 text-xs bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-600",
        children: topic
    }, topic, false, {
        fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
        lineNumber: 388,
        columnNumber: 10
    }, this);
}
function SectionQuizClient(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "2682b7cd8cc37012f2151a576b17e57e678cd9e106dcda54e8fcfc9f8cbce8db") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2682b7cd8cc37012f2151a576b17e57e678cd9e106dcda54e8fcfc9f8cbce8db";
    }
    const { sectionId } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 403,
                columnNumber: 73
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 403,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== sectionId) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: t1,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionQuizContent, {
                sectionId: sectionId
            }, void 0, false, {
                fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
                lineNumber: 410,
                columnNumber: 34
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/quiz/[section]/SectionQuizClient.tsx",
            lineNumber: 410,
            columnNumber: 10
        }, this);
        $[2] = sectionId;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c1 = SectionQuizClient;
var _c, _c1;
__turbopack_context__.k.register(_c, "SectionQuizContent");
__turbopack_context__.k.register(_c1, "SectionQuizClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/Feedback.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Feedback",
    ()=>Feedback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.mjs [app-client] (ecmascript) <export default as Zap>");
'use client';
;
;
;
function Feedback(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(36);
    if ($[0] !== "83d5bfb0d76d71148d611d2fd31f1ec3f907de4ba2782e7dc43fb6c62e8b7e59") {
        for(let $i = 0; $i < 36; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "83d5bfb0d76d71148d611d2fd31f1ec3f907de4ba2782e7dc43fb6c62e8b7e59";
    }
    const { isCorrect, explanation, slideRef, correctAnswer, options, type } = t0;
    let t1;
    if ($[1] !== correctAnswer || $[2] !== options || $[3] !== type) {
        t1 = ({
            "Feedback[getCorrectAnswerText]": ()=>{
                if (type === "true_false") {
                    return correctAnswer === true ? "\u04AE\u043D\u044D\u043D" : "\u0425\u0443\u0434\u0430\u043B";
                }
                if (type === "multi_select" && Array.isArray(correctAnswer) && options) {
                    return correctAnswer.map({
                        "Feedback[getCorrectAnswerText > correctAnswer.map()]": (idx)=>options[idx]
                    }["Feedback[getCorrectAnswerText > correctAnswer.map()]"]).join(", ");
                }
                if (options && typeof correctAnswer === "number") {
                    return options[correctAnswer];
                }
                return String(correctAnswer);
            }
        })["Feedback[getCorrectAnswerText]"];
        $[1] = correctAnswer;
        $[2] = options;
        $[3] = type;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const getCorrectAnswerText = t1;
    const t2 = `p-4 rounded-xl border-l-4 animate-scale-in ${isCorrect ? "bg-green-50 dark:bg-green-900/20 border-green-500 text-green-800 dark:text-green-200" : "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-200"}`;
    let t3;
    if ($[5] !== isCorrect) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${\n          isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'\n        }",
            children: isCorrect ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "w-5 h-5 text-green-600 dark:text-green-400",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/Feedback.tsx",
                lineNumber: 60,
                columnNumber: 217
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                className: "w-5 h-5 text-red-600 dark:text-red-400",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/Feedback.tsx",
                lineNumber: 60,
                columnNumber: 309
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 60,
            columnNumber: 10
        }, this);
        $[5] = isCorrect;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const t4 = isCorrect ? "\u0417\u04E9\u0432 \u0445\u0430\u0440\u0438\u0443\u043B\u0442! \uD83C\uDF89" : "\u0411\u0443\u0440\u0443\u0443 \u0445\u0430\u0440\u0438\u0443\u043B\u0442";
    let t5;
    if ($[7] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-semibold",
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    const t6 = isCorrect ? "\u0410\u043C\u0436\u0438\u043B\u0442\u0442\u0430\u0439" : "\u0414\u0430\u0445\u0438\u043D \u043E\u0440\u043E\u043B\u0434\u043E\u043D\u043E \u0443\u0443";
    let t7;
    if ($[9] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "px-2 py-0.5 text-xs font-medium rounded-full ${\n              isCorrect\n                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'\n                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'\n            }",
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[9] = t6;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t5 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                t5,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 86,
            columnNumber: 10
        }, this);
        $[11] = t5;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== explanation) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm leading-relaxed",
            children: explanation
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 95,
            columnNumber: 10
        }, this);
        $[14] = explanation;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
            className: "w-3.5 h-3.5",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    let t11;
    if ($[17] !== slideRef) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-xs",
            children: [
                t10,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        "Слайд ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: [
                                "#",
                                slideRef
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/quiz/Feedback.tsx",
                            lineNumber: 110,
                            columnNumber: 77
                        }, this),
                        "-ыг дахин уншаарай"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/quiz/Feedback.tsx",
                    lineNumber: 110,
                    columnNumber: 65
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 110,
            columnNumber: 11
        }, this);
        $[17] = slideRef;
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    let t12;
    if ($[19] !== getCorrectAnswerText || $[20] !== isCorrect) {
        t12 = !isCorrect && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 mb-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                            className: "w-4 h-4 text-amber-500",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/quiz/Feedback.tsx",
                            lineNumber: 118,
                            columnNumber: 179
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-medium",
                            children: "Зөв хариулт:"
                        }, void 0, false, {
                            fileName: "[project]/src/components/quiz/Feedback.tsx",
                            lineNumber: 118,
                            columnNumber: 240
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/quiz/Feedback.tsx",
                    lineNumber: 118,
                    columnNumber: 133
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",
                    children: getCorrectAnswerText()
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/Feedback.tsx",
                    lineNumber: 118,
                    columnNumber: 295
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 118,
            columnNumber: 25
        }, this);
        $[19] = getCorrectAnswerText;
        $[20] = isCorrect;
        $[21] = t12;
    } else {
        t12 = $[21];
    }
    let t13;
    if ($[22] !== isCorrect) {
        t13 = isCorrect && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs flex items-center gap-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                    className: "w-3.5 h-3.5",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/Feedback.tsx",
                    lineNumber: 127,
                    columnNumber: 71
                }, this),
                "Дараагийн асуулт руу шилжинэ..."
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 127,
            columnNumber: 24
        }, this);
        $[22] = isCorrect;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    let t14;
    if ($[24] !== t11 || $[25] !== t12 || $[26] !== t13 || $[27] !== t8 || $[28] !== t9) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 space-y-3",
            children: [
                t8,
                t9,
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[24] = t11;
        $[25] = t12;
        $[26] = t13;
        $[27] = t8;
        $[28] = t9;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== t14 || $[31] !== t3) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-3",
            children: [
                t3,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[30] = t14;
        $[31] = t3;
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    let t16;
    if ($[33] !== t15 || $[34] !== t2) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            role: "alert",
            "aria-live": "polite",
            children: t15
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/Feedback.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[33] = t15;
        $[34] = t2;
        $[35] = t16;
    } else {
        t16 = $[35];
    }
    return t16;
}
_c = Feedback;
var _c;
__turbopack_context__.k.register(_c, "Feedback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/MultiSelectOption.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MultiSelectOption",
    ()=>MultiSelectOption
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.mjs [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs [app-client] (ecmascript) <export default as CheckSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-x.mjs [app-client] (ecmascript) <export default as XSquare>");
'use client';
;
;
;
function MultiSelectOption(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(30);
    if ($[0] !== "620c1b7bfaf76140294f77da8bde52c096c96d263447785879e9d7ffa79e6ff7") {
        for(let $i = 0; $i < 30; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "620c1b7bfaf76140294f77da8bde52c096c96d263447785879e9d7ffa79e6ff7";
    }
    const { option, isSelected, onToggle, disabled, isCorrect, userAnswer } = t0;
    const showResult = disabled && isCorrect !== undefined;
    const isUserAnswer = showResult && userAnswer === true;
    const isRightAnswer = showResult && isCorrect;
    const baseClasses = `
    w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base
    focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2
    ${disabled ? "opacity-75 cursor-not-allowed" : "cursor-pointer"}
  `;
    let variantClasses;
    if (showResult) {
        if (isRightAnswer) {
            variantClasses = "bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-600";
        } else {
            if (isUserAnswer && !isRightAnswer) {
                variantClasses = "bg-red-50 dark:bg-red-900/20 border-red-400 dark:border-red-600";
            } else {
                variantClasses = "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700";
            }
        }
    } else {
        if (isSelected) {
            variantClasses = "bg-primary/10 border-primary dark:bg-primary/20";
        } else {
            variantClasses = "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:bg-primary/5";
        }
    }
    const t1 = `${baseClasses} ${variantClasses} flex items-start gap-3`;
    let t2;
    if ($[1] !== isRightAnswer || $[2] !== isSelected || $[3] !== isUserAnswer || $[4] !== showResult) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-shrink-0 relative w-5 h-5 mt-0.5",
            children: showResult ? isRightAnswer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckSquare$3e$__["CheckSquare"], {
                className: "w-5 h-5 text-green-500",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
                lineNumber: 59,
                columnNumber: 95
            }, this) : isUserAnswer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XSquare$3e$__["XSquare"], {
                className: "w-5 h-5 text-red-500",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
                lineNumber: 59,
                columnNumber: 182
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                className: "w-5 h-5 text-gray-400",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
                lineNumber: 59,
                columnNumber: 248
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isSelected ? "border-primary bg-primary" : "border-gray-300 dark:border-gray-600"}`,
                children: isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "w-3 h-3 text-white",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
                    lineNumber: 59,
                    columnNumber: 509
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
                lineNumber: 59,
                columnNumber: 314
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 59,
            columnNumber: 10
        }, this);
        $[1] = isRightAnswer;
        $[2] = isSelected;
        $[3] = isUserAnswer;
        $[4] = showResult;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== option) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex-1 text-gray-900 dark:text-gray-100 leading-relaxed",
            children: option
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[6] = option;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== isRightAnswer || $[9] !== isUserAnswer || $[10] !== showResult) {
        t4 = showResult && isRightAnswer && !isUserAnswer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "px-2 py-0.5 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 rounded-full flex-shrink-0",
            children: "Зөв"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 78,
            columnNumber: 58
        }, this);
        $[8] = isRightAnswer;
        $[9] = isUserAnswer;
        $[10] = showResult;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    let t5;
    if ($[12] !== isRightAnswer || $[13] !== isUserAnswer || $[14] !== showResult) {
        t5 = showResult && isUserAnswer && !isRightAnswer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/30 rounded-full flex-shrink-0",
            children: "Буруу"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 88,
            columnNumber: 58
        }, this);
        $[12] = isRightAnswer;
        $[13] = isUserAnswer;
        $[14] = showResult;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    let t6;
    if ($[16] !== onToggle) {
        t6 = ({
            "MultiSelectOption[<input>.onChange]": (e)=>onToggle(e.target.checked)
        })["MultiSelectOption[<input>.onChange]"];
        $[16] = onToggle;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    const t7 = `Сонгох: ${option}`;
    let t8;
    if ($[18] !== disabled || $[19] !== isSelected || $[20] !== t6 || $[21] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "checkbox",
            checked: isSelected,
            onChange: t6,
            disabled: disabled,
            className: "sr-only",
            "aria-label": t7
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[18] = disabled;
        $[19] = isSelected;
        $[20] = t6;
        $[21] = t7;
        $[22] = t8;
    } else {
        t8 = $[22];
    }
    let t9;
    if ($[23] !== t1 || $[24] !== t2 || $[25] !== t3 || $[26] !== t4 || $[27] !== t5 || $[28] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: t1,
            children: [
                t2,
                t3,
                t4,
                t5,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/MultiSelectOption.tsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        $[23] = t1;
        $[24] = t2;
        $[25] = t3;
        $[26] = t4;
        $[27] = t5;
        $[28] = t8;
        $[29] = t9;
    } else {
        t9 = $[29];
    }
    return t9;
}
_c = MultiSelectOption;
var _c;
__turbopack_context__.k.register(_c, "MultiSelectOption");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/OptionButton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OptionButton",
    ()=>OptionButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.mjs [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
'use client';
;
;
;
function OptionButton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "3a9e55f1e0d3d60269b90fc64af4214e587c76a0939b5c73300b4b58e97eefa9") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3a9e55f1e0d3d60269b90fc64af4214e587c76a0939b5c73300b4b58e97eefa9";
    }
    const { option, value, isSelected, onSelect, disabled, isCorrect, userAnswer } = t0;
    const showResult = disabled && isCorrect !== undefined;
    const isUserAnswer = showResult && userAnswer === value;
    const isRightAnswer = showResult && isCorrect;
    let variantClasses;
    if (showResult) {
        if (isRightAnswer) {
            variantClasses = "bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-600";
        } else {
            if (isUserAnswer) {
                variantClasses = "bg-red-50 dark:bg-red-900/20 border-red-400 dark:border-red-600";
            } else {
                variantClasses = "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700";
            }
        }
    } else {
        if (isSelected) {
            variantClasses = "bg-primary/10 border-primary dark:bg-primary/20";
        } else {
            variantClasses = "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:bg-primary/5";
        }
    }
    const t1 = `${"\n    w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base\n    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2\n    disabled:opacity-50 disabled:cursor-not-allowed\n  "} ${variantClasses}`;
    let t2;
    if ($[1] !== isRightAnswer || $[2] !== isSelected || $[3] !== isUserAnswer || $[4] !== showResult) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-shrink-0 relative w-6 h-6",
            children: showResult ? isRightAnswer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "w-6 h-6 text-green-500",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/OptionButton.tsx",
                lineNumber: 55,
                columnNumber: 88
            }, this) : isUserAnswer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                className: "w-6 h-6 text-red-500",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/OptionButton.tsx",
                lineNumber: 55,
                columnNumber: 175
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                className: "w-6 h-6 text-gray-400",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/OptionButton.tsx",
                lineNumber: 55,
                columnNumber: 241
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? "border-primary bg-primary" : "border-gray-300 dark:border-gray-600"}`,
                children: isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "w-3.5 h-3.5 text-white",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/OptionButton.tsx",
                    lineNumber: 55,
                    columnNumber: 507
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/OptionButton.tsx",
                lineNumber: 55,
                columnNumber: 307
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/OptionButton.tsx",
            lineNumber: 55,
            columnNumber: 10
        }, this);
        $[1] = isRightAnswer;
        $[2] = isSelected;
        $[3] = isUserAnswer;
        $[4] = showResult;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== option) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex-1 text-gray-900 dark:text-gray-100 leading-relaxed",
            children: option
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/OptionButton.tsx",
            lineNumber: 66,
            columnNumber: 10
        }, this);
        $[6] = option;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== isRightAnswer || $[9] !== isUserAnswer || $[10] !== showResult) {
        t4 = showResult && isRightAnswer && !isUserAnswer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 rounded-full",
            children: "Зөв"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/OptionButton.tsx",
            lineNumber: 74,
            columnNumber: 58
        }, this);
        $[8] = isRightAnswer;
        $[9] = isUserAnswer;
        $[10] = showResult;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    let t5;
    if ($[12] !== t2 || $[13] !== t3 || $[14] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3",
            children: [
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/OptionButton.tsx",
            lineNumber: 84,
            columnNumber: 10
        }, this);
        $[12] = t2;
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    let t6;
    if ($[16] !== disabled || $[17] !== isSelected || $[18] !== onSelect || $[19] !== t1 || $[20] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onSelect,
            disabled: disabled,
            className: t1,
            "aria-pressed": isSelected,
            "aria-disabled": disabled,
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/OptionButton.tsx",
            lineNumber: 94,
            columnNumber: 10
        }, this);
        $[16] = disabled;
        $[17] = isSelected;
        $[18] = onSelect;
        $[19] = t1;
        $[20] = t5;
        $[21] = t6;
    } else {
        t6 = $[21];
    }
    return t6;
}
_c = OptionButton;
var _c;
__turbopack_context__.k.register(_c, "OptionButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/QuestionCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QuestionCard",
    ()=>QuestionCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$OptionButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/OptionButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$MultiSelectOption$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/MultiSelectOption.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$Feedback$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/quiz/Feedback.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
function QuestionCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(73);
    if ($[0] !== "e83c5fcfbf2f61226c238551d635507317fd2d9a3dcfffa56d5fa7982d0e741f") {
        for(let $i = 0; $i < 73; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e83c5fcfbf2f61226c238551d635507317fd2d9a3dcfffa56d5fa7982d0e741f";
    }
    const { question, userAnswer, onAnswerChange, showFeedback, isSubmitted, questionNumber } = t0;
    const isAnswered = userAnswer !== null && userAnswer !== undefined;
    const isMultiSelect = question.type === "multi_select";
    let t1;
    if ($[1] !== question.options || $[2] !== question.shuffledOptions) {
        t1 = question.shuffledOptions ?? question.options ?? [];
        $[1] = question.options;
        $[2] = question.shuffledOptions;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const displayOptions = t1;
    const correctForDisplay = question.correctIndexMap ?? question.correct;
    let t2;
    bb0: {
        if (!isSubmitted || userAnswer === null || userAnswer === undefined) {
            t2 = null;
            break bb0;
        }
        const correct = correctForDisplay;
        if (question.type === "true_false") {
            t2 = userAnswer === correct;
            break bb0;
        }
        if (isMultiSelect) {
            let t3;
            if ($[4] !== correct) {
                t3 = Array.isArray(correct) ? correct : [];
                $[4] = correct;
                $[5] = t3;
            } else {
                t3 = $[5];
            }
            const correctArray = t3;
            let t4;
            if ($[6] !== userAnswer) {
                t4 = Array.isArray(userAnswer) ? userAnswer : [];
                $[6] = userAnswer;
                $[7] = t4;
            } else {
                t4 = $[7];
            }
            const answerArray = t4;
            if (answerArray.length !== correctArray.length) {
                t2 = false;
                break bb0;
            }
            let t5;
            if ($[8] !== answerArray || $[9] !== correctArray) {
                t5 = answerArray.every({
                    "QuestionCard[answerArray.every()]": (ans)=>correctArray.includes(ans)
                }["QuestionCard[answerArray.every()]"]) && correctArray.every({
                    "QuestionCard[correctArray.every()]": (c)=>answerArray.includes(c)
                }["QuestionCard[correctArray.every()]"]);
                $[8] = answerArray;
                $[9] = correctArray;
                $[10] = t5;
            } else {
                t5 = $[10];
            }
            t2 = t5;
            break bb0;
        }
        t2 = userAnswer === correct;
    }
    const isCorrect = t2;
    let t3;
    if ($[11] !== questionNumber) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary text-sm sm:text-base font-bold",
            children: questionNumber
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        $[11] = questionNumber;
        $[12] = t3;
    } else {
        t3 = $[12];
    }
    let t4;
    if ($[13] !== question.question) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100 leading-relaxed",
            children: question.question
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 110,
            columnNumber: 10
        }, this);
        $[13] = question.question;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    const t5 = isMultiSelect && " \u2014 \u041E\u043B\u043E\u043D \u0445\u0430\u0440\u0438\u0443\u043B\u0442 \u0441\u043E\u043D\u0433\u043E\u0445";
    let t6;
    if ($[15] !== question.slideRef || $[16] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-gray-500 dark:text-gray-400 mt-1",
            children: [
                "Слайд #",
                question.slideRef,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 119,
            columnNumber: 10
        }, this);
        $[15] = question.slideRef;
        $[16] = t5;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    let t7;
    if ($[18] !== t4 || $[19] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1",
            children: [
                t4,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 128,
            columnNumber: 10
        }, this);
        $[18] = t4;
        $[19] = t6;
        $[20] = t7;
    } else {
        t7 = $[20];
    }
    let t8;
    if ($[21] !== t3 || $[22] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-2.5 sm:gap-3",
            children: [
                t3,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 137,
            columnNumber: 10
        }, this);
        $[21] = t3;
        $[22] = t7;
        $[23] = t8;
    } else {
        t8 = $[23];
    }
    const t9 = isMultiSelect ? "group" : "radiogroup";
    let t10;
    if ($[24] !== correctForDisplay || $[25] !== isSubmitted || $[26] !== onAnswerChange || $[27] !== question.type || $[28] !== userAnswer) {
        t10 = question.type === "true_false" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$OptionButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OptionButton"], {
                    option: "\u04AE\u043D\u044D\u043D",
                    value: true,
                    isSelected: userAnswer === true,
                    onSelect: {
                        "QuestionCard[<OptionButton>.onSelect]": ()=>onAnswerChange(true)
                    }["QuestionCard[<OptionButton>.onSelect]"],
                    disabled: isSubmitted,
                    isCorrect: isSubmitted ? correctForDisplay === true : undefined,
                    userAnswer: isSubmitted && typeof userAnswer === "boolean" ? userAnswer : undefined
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuestionCard.tsx",
                    lineNumber: 147,
                    columnNumber: 47
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$OptionButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OptionButton"], {
                    option: "\u0425\u0443\u0434\u0430\u043B",
                    value: false,
                    isSelected: userAnswer === false,
                    onSelect: {
                        "QuestionCard[<OptionButton>.onSelect]": ()=>onAnswerChange(false)
                    }["QuestionCard[<OptionButton>.onSelect]"],
                    disabled: isSubmitted,
                    isCorrect: isSubmitted ? correctForDisplay === false : undefined,
                    userAnswer: isSubmitted && typeof userAnswer === "boolean" ? userAnswer : undefined
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuestionCard.tsx",
                    lineNumber: 149,
                    columnNumber: 226
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 147,
            columnNumber: 45
        }, this);
        $[24] = correctForDisplay;
        $[25] = isSubmitted;
        $[26] = onAnswerChange;
        $[27] = question.type;
        $[28] = userAnswer;
        $[29] = t10;
    } else {
        t10 = $[29];
    }
    let t11;
    if ($[30] !== correctForDisplay || $[31] !== displayOptions || $[32] !== isSubmitted || $[33] !== onAnswerChange || $[34] !== question.type || $[35] !== userAnswer) {
        t11 = question.type === "multi_select" && displayOptions.length > 0 && displayOptions.map({
            "QuestionCard[displayOptions.map()]": (option, idx)=>{
                const correctArray_0 = Array.isArray(correctForDisplay) ? correctForDisplay : [];
                const isOptionCorrect = correctArray_0.includes(idx);
                const isSelected = Array.isArray(userAnswer) && userAnswer.includes(idx);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$MultiSelectOption$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MultiSelectOption"], {
                    option: option,
                    index: idx,
                    isSelected: isSelected,
                    onToggle: {
                        "QuestionCard[displayOptions.map() > <MultiSelectOption>.onToggle]": (checked)=>{
                            const current = Array.isArray(userAnswer) ? userAnswer : [];
                            const next = checked ? [
                                ...current,
                                idx
                            ] : current.filter({
                                "QuestionCard[displayOptions.map() > <MultiSelectOption>.onToggle > current.filter()]": (i)=>i !== idx
                            }["QuestionCard[displayOptions.map() > <MultiSelectOption>.onToggle > current.filter()]"]);
                            onAnswerChange(next);
                        }
                    }["QuestionCard[displayOptions.map() > <MultiSelectOption>.onToggle]"],
                    disabled: isSubmitted,
                    isCorrect: isSubmitted ? isOptionCorrect : undefined,
                    userAnswer: isSubmitted && Array.isArray(userAnswer) ? isSelected : undefined
                }, idx, false, {
                    fileName: "[project]/src/components/quiz/QuestionCard.tsx",
                    lineNumber: 168,
                    columnNumber: 16
                }, this);
            }
        }["QuestionCard[displayOptions.map()]"]);
        $[30] = correctForDisplay;
        $[31] = displayOptions;
        $[32] = isSubmitted;
        $[33] = onAnswerChange;
        $[34] = question.type;
        $[35] = userAnswer;
        $[36] = t11;
    } else {
        t11 = $[36];
    }
    let t12;
    if ($[37] !== correctForDisplay || $[38] !== displayOptions || $[39] !== isSubmitted || $[40] !== onAnswerChange || $[41] !== question.type || $[42] !== userAnswer) {
        t12 = question.type !== "true_false" && question.type !== "multi_select" && displayOptions.length > 0 && displayOptions.map({
            "QuestionCard[displayOptions.map()]": (option_0, idx_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$OptionButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OptionButton"], {
                    option: option_0,
                    value: idx_0,
                    isSelected: userAnswer === idx_0,
                    onSelect: {
                        "QuestionCard[displayOptions.map() > <OptionButton>.onSelect]": ()=>onAnswerChange(idx_0)
                    }["QuestionCard[displayOptions.map() > <OptionButton>.onSelect]"],
                    disabled: isSubmitted,
                    isCorrect: isSubmitted ? correctForDisplay === idx_0 : undefined,
                    userAnswer: isSubmitted && typeof userAnswer === "number" ? userAnswer : undefined
                }, idx_0, false, {
                    fileName: "[project]/src/components/quiz/QuestionCard.tsx",
                    lineNumber: 192,
                    columnNumber: 66
                }, this)
        }["QuestionCard[displayOptions.map()]"]);
        $[37] = correctForDisplay;
        $[38] = displayOptions;
        $[39] = isSubmitted;
        $[40] = onAnswerChange;
        $[41] = question.type;
        $[42] = userAnswer;
        $[43] = t12;
    } else {
        t12 = $[43];
    }
    let t13;
    if ($[44] !== t10 || $[45] !== t11 || $[46] !== t12 || $[47] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2.5 sm:space-y-3",
            role: t9,
            "aria-label": "\u0425\u0430\u0440\u0438\u0443\u043B\u0442\u044B\u043D \u0441\u043E\u043D\u0433\u043E\u043B\u0442\u0443\u0443\u0434",
            children: [
                t10,
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        $[44] = t10;
        $[45] = t11;
        $[46] = t12;
        $[47] = t9;
        $[48] = t13;
    } else {
        t13 = $[48];
    }
    let t14;
    if ($[49] !== correctForDisplay || $[50] !== displayOptions || $[51] !== isCorrect || $[52] !== isSubmitted || $[53] !== question.explanation || $[54] !== question.slideRef || $[55] !== question.type || $[56] !== showFeedback || $[57] !== userAnswer) {
        t14 = showFeedback && isSubmitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$quiz$2f$Feedback$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Feedback"], {
            isCorrect: isCorrect === true,
            explanation: question.explanation,
            slideRef: question.slideRef,
            correctAnswer: correctForDisplay,
            options: displayOptions,
            userAnswer: userAnswer,
            type: question.type
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 219,
            columnNumber: 42
        }, this);
        $[49] = correctForDisplay;
        $[50] = displayOptions;
        $[51] = isCorrect;
        $[52] = isSubmitted;
        $[53] = question.explanation;
        $[54] = question.slideRef;
        $[55] = question.type;
        $[56] = showFeedback;
        $[57] = userAnswer;
        $[58] = t14;
    } else {
        t14 = $[58];
    }
    let t15;
    if ($[59] !== isAnswered || $[60] !== isSubmitted || $[61] !== showFeedback) {
        t15 = isAnswered && !isSubmitted && !showFeedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-center text-xs sm:text-sm text-primary bg-primary/5 rounded-lg p-2.5 sm:p-3",
            children: '👍 Хариулт сонгогдлоо. Дараагийн асуулт руу явах эсвэл "Боловсруулах" товчийг дарна уу.'
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 235,
            columnNumber: 58
        }, this);
        $[59] = isAnswered;
        $[60] = isSubmitted;
        $[61] = showFeedback;
        $[62] = t15;
    } else {
        t15 = $[62];
    }
    let t16;
    if ($[63] !== isAnswered || $[64] !== isMultiSelect || $[65] !== isSubmitted) {
        t16 = !isAnswered && !isSubmitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 py-2 sm:py-3",
            children: isMultiSelect ? "\u041D\u044D\u0433 \u044D\u0441\u0432\u044D\u043B \u0445\u044D\u0434 \u0445\u044D\u0434\u044D\u043D \u0445\u0430\u0440\u0438\u0443\u043B\u0442 \u0441\u043E\u043D\u0433\u043E\u043D\u043E \u0443\u0443" : "\u0425\u0430\u0440\u0438\u0443\u043B\u0442\u044B\u0433 \u0441\u043E\u043D\u0433\u043E\u043D\u043E \u0443\u0443"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 245,
            columnNumber: 42
        }, this);
        $[63] = isAnswered;
        $[64] = isMultiSelect;
        $[65] = isSubmitted;
        $[66] = t16;
    } else {
        t16 = $[66];
    }
    let t17;
    if ($[67] !== t13 || $[68] !== t14 || $[69] !== t15 || $[70] !== t16 || $[71] !== t8) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "elevated",
            padding: "lg",
            className: "animate-fade-in",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "space-y-4 sm:space-y-6",
                children: [
                    t8,
                    t13,
                    t14,
                    t15,
                    t16
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/quiz/QuestionCard.tsx",
                lineNumber: 255,
                columnNumber: 77
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuestionCard.tsx",
            lineNumber: 255,
            columnNumber: 11
        }, this);
        $[67] = t13;
        $[68] = t14;
        $[69] = t15;
        $[70] = t16;
        $[71] = t8;
        $[72] = t17;
    } else {
        t17 = $[72];
    }
    return t17;
}
_c = QuestionCard;
var _c;
__turbopack_context__.k.register(_c, "QuestionCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/QuizHeader.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QuizHeader",
    ()=>QuizHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.mjs [app-client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function QuizHeader(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "f7f01612b274da87363cb33a0d836fa4ab0ab7548458da0b6eae4d884a208730") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f7f01612b274da87363cb33a0d836fa4ab0ab7548458da0b6eae4d884a208730";
    }
    const { sectionTitle, currentQuestion, totalQuestions, progress, score, showTarget } = t0;
    let t1;
    if ($[1] !== sectionTitle) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl font-bold text-gray-900 dark:text-gray-100",
            children: sectionTitle
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[1] = sectionTitle;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== showTarget) {
        t2 = showTarget && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-sm text-primary",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizHeader.tsx",
                    lineNumber: 40,
                    columnNumber: 86
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Хальгас шалгуур"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizHeader.tsx",
                    lineNumber: 40,
                    columnNumber: 135
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 40,
            columnNumber: 24
        }, this);
        $[3] = showTarget;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t1 || $[6] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between",
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== currentQuestion || $[9] !== totalQuestions) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-600 dark:text-gray-400",
            children: [
                "Асуулт ",
                currentQuestion,
                " / ",
                totalQuestions
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[8] = currentQuestion;
        $[9] = totalQuestions;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] !== score) {
        t5 = score !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-bold text-gray-900 dark:text-gray-100",
            children: [
                "Оноо: ",
                score
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 66,
            columnNumber: 33
        }, this);
        $[11] = score;
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    let t6;
    if ($[13] !== t4 || $[14] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between text-sm",
            children: [
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 74,
            columnNumber: 10
        }, this);
        $[13] = t4;
        $[14] = t5;
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    let t7;
    if ($[16] !== progress) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
            value: progress,
            size: "md",
            showLabel: false
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 83,
            columnNumber: 10
        }, this);
        $[16] = progress;
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    let t8;
    if ($[18] !== showTarget) {
        t8 = showTarget && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                    className: "w-4 h-4 text-amber-500",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizHeader.tsx",
                    lineNumber: 91,
                    columnNumber: 121
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: '≥80% аввал "Халгас алдарт" знаг'
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizHeader.tsx",
                    lineNumber: 91,
                    columnNumber: 185
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 91,
            columnNumber: 24
        }, this);
        $[18] = showTarget;
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    let t9;
    if ($[20] !== t3 || $[21] !== t6 || $[22] !== t7 || $[23] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                t3,
                t6,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizHeader.tsx",
            lineNumber: 99,
            columnNumber: 10
        }, this);
        $[20] = t3;
        $[21] = t6;
        $[22] = t7;
        $[23] = t8;
        $[24] = t9;
    } else {
        t9 = $[24];
    }
    return t9;
}
_c = QuizHeader;
var _c;
__turbopack_context__.k.register(_c, "QuizHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/QuizNavigation.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QuizNavigation",
    ()=>QuizNavigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flag.mjs [app-client] (ecmascript) <export default as Flag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function QuizNavigation(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(33);
    if ($[0] !== "e7556947c8bd9f81ddd1ff72eaa28d32e0fd304308947c359a2036463a6b83fc") {
        for(let $i = 0; $i < 33; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e7556947c8bd9f81ddd1ff72eaa28d32e0fd304308947c359a2036463a6b83fc";
    }
    const { currentIndex, totalQuestions, userAnswer, isSubmitted, showFeedback, onPrevious, onNext, onSubmit } = t0;
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === totalQuestions - 1;
    const isAnswered = userAnswer !== null && userAnswer !== undefined;
    const canNavigate = !isSubmitted && !showFeedback;
    if (isSubmitted) {
        return null;
    }
    const t1 = isFirst || !canNavigate;
    let t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
            className: "w-4 h-4",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Өмнөх"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 47,
            columnNumber: 10
        }, this);
        $[1] = t2;
        $[2] = t3;
    } else {
        t2 = $[1];
        t3 = $[2];
    }
    let t4;
    if ($[3] !== onPrevious || $[4] !== t1) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "ghost",
            size: "md",
            onClick: onPrevious,
            disabled: t1,
            "aria-label": "\u04E8\u043C\u043D\u04E9\u0445 \u0430\u0441\u0443\u0443\u043B\u0442",
            className: "flex items-center gap-2",
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 56,
            columnNumber: 10
        }, this);
        $[3] = onPrevious;
        $[4] = t1;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== canNavigate || $[7] !== currentIndex || $[8] !== totalQuestions) {
        let t6;
        if ($[10] !== canNavigate || $[11] !== currentIndex) {
            t6 = ({
                "QuizNavigation[Array.from()]": (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "QuizNavigation[Array.from() > <button>.onClick]": ()=>{
                                if (canNavigate && i !== currentIndex) {}
                            }
                        }["QuizNavigation[Array.from() > <button>.onClick]"],
                        disabled: !canNavigate,
                        className: `w-8 h-8 rounded-lg text-xs font-medium transition-colors ${i === currentIndex ? "bg-primary text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"}`,
                        "aria-label": `Асуулт ${i + 1}`,
                        "aria-current": i === currentIndex ? "step" : undefined,
                        children: i + 1
                    }, i, false, {
                        fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                        lineNumber: 68,
                        columnNumber: 51
                    }, this)
            })["QuizNavigation[Array.from()]"];
            $[10] = canNavigate;
            $[11] = currentIndex;
            $[12] = t6;
        } else {
            t6 = $[12];
        }
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1",
            "aria-label": "\u0410\u0441\u0443\u0443\u043B\u0442\u044B\u043D \u044D\u0440\u044D\u043C\u0431\u044D",
            children: Array.from({
                length: totalQuestions
            }, t6)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[6] = canNavigate;
        $[7] = currentIndex;
        $[8] = totalQuestions;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[13] !== canNavigate || $[14] !== isAnswered || $[15] !== isLast || $[16] !== onNext) {
        t6 = !isLast && canNavigate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "secondary",
            size: "md",
            onClick: onNext,
            disabled: !isAnswered,
            className: "flex items-center gap-2",
            "aria-label": "\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D \u0430\u0441\u0443\u0443\u043B\u0442",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Дараагийн"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 92,
                    columnNumber: 257
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 92,
                    columnNumber: 279
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 92,
            columnNumber: 36
        }, this);
        $[13] = canNavigate;
        $[14] = isAnswered;
        $[15] = isLast;
        $[16] = onNext;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    let t7;
    if ($[18] !== canNavigate || $[19] !== isAnswered || $[20] !== isLast || $[21] !== onSubmit) {
        t7 = isLast && canNavigate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "primary",
            size: "md",
            onClick: onSubmit,
            disabled: !isAnswered,
            className: "flex items-center gap-2",
            "aria-label": "\u0412\u0438\u043A\u0442\u043E\u0440\u0438\u043D \u0434\u0443\u0443\u0441\u0433\u0430\u0445",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 103,
                    columnNumber: 256
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Боловсруулах"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 103,
                    columnNumber: 304
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 103,
            columnNumber: 35
        }, this);
        $[18] = canNavigate;
        $[19] = isAnswered;
        $[20] = isLast;
        $[21] = onSubmit;
        $[22] = t7;
    } else {
        t7 = $[22];
    }
    let t8;
    if ($[23] !== canNavigate) {
        t8 = !canNavigate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "ghost",
            size: "md",
            disabled: true,
            className: "flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 114,
                    columnNumber: 112
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Хариулт автоматаар шалгагдлаа"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
                    lineNumber: 114,
                    columnNumber: 159
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 114,
            columnNumber: 26
        }, this);
        $[23] = canNavigate;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    let t9;
    if ($[25] !== t6 || $[26] !== t7 || $[27] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                t6,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[25] = t6;
        $[26] = t7;
        $[27] = t8;
        $[28] = t9;
    } else {
        t9 = $[28];
    }
    let t10;
    if ($[29] !== t4 || $[30] !== t5 || $[31] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700",
            children: [
                t4,
                t5,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/QuizNavigation.tsx",
            lineNumber: 132,
            columnNumber: 11
        }, this);
        $[29] = t4;
        $[30] = t5;
        $[31] = t9;
        $[32] = t10;
    } else {
        t10 = $[32];
    }
    return t10;
}
_c = QuizNavigation;
var _c;
__turbopack_context__.k.register(_c, "QuizNavigation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/quiz/ResultsSummary.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ResultsSummary",
    ()=>ResultsSummary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.mjs [app-client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.mjs [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ProgressBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function ResultsSummary(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(78);
    if ($[0] !== "9dcc5e6d956738be61b08d58a690e9947158da690070551fb2c7630d6c920d45") {
        for(let $i = 0; $i < 78; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9dcc5e6d956738be61b08d58a690e9947158da690070551fb2c7630d6c920d45";
    }
    const { sectionId, sectionTitle, score, total, percentage, answers, questions, onRetryMissed, onRetryAll, onBackToList, missedOnly, sectionBreakdown } = t0;
    const passed = percentage >= 70;
    const isFinal = sectionId === "final";
    const t1 = `w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center ${passed ? "bg-green-100 dark:bg-green-900/30" : "bg-red-100 dark:bg-red-900/30"}`;
    let t2;
    if ($[1] !== passed) {
        t2 = passed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
            className: "w-9 h-9 sm:w-12 sm:h-12 text-green-600 dark:text-green-400",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 53,
            columnNumber: 19
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
            className: "w-9 h-9 sm:w-12 sm:h-12 text-red-600 dark:text-red-400",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 53,
            columnNumber: 127
        }, this);
        $[1] = passed;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== t1 || $[4] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== sectionTitle) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100",
            children: sectionTitle
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[6] = sectionTitle;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    const t5 = isFinal ? "\u0425\u0430\u043B\u044C\u0433\u0430\u0441 \u0448\u0430\u043B\u0433\u0443\u0443\u0440" : "\u0421\u044D\u0434\u044D\u0432\u0438\u0439\u043D \u0448\u0430\u043B\u0433\u0443\u0443\u0440";
    let t6;
    if ($[8] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600 dark:text-gray-400",
            children: [
                t5,
                " дууслаа"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[8] = t5;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== t4 || $[11] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t4,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 87,
            columnNumber: 10
        }, this);
        $[10] = t4;
        $[11] = t6;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t3 || $[14] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center gap-3 sm:gap-4 mb-4 sm:mb-6",
            children: [
                t3,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 96,
            columnNumber: 10
        }, this);
        $[13] = t3;
        $[14] = t7;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "50",
            cy: "50",
            r: "45",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "10",
            className: "text-gray-200 dark:text-gray-700"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 105,
            columnNumber: 10
        }, this);
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    const t10 = 283 - 283 * percentage / 100;
    const t11 = `transition-all duration-1000 ${passed ? "text-success" : "text-error"}`;
    let t12;
    if ($[17] !== t10 || $[18] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-36 h-36 sm:w-48 sm:h-48 transform -rotate-90",
            viewBox: "0 0 100 100",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "50",
                    cy: "50",
                    r: "45",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "10",
                    strokeDasharray: 283,
                    strokeDashoffset: t10,
                    strokeLinecap: "round",
                    className: t11
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 114,
                    columnNumber: 101
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 114,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t11;
        $[19] = t12;
    } else {
        t12 = $[19];
    }
    let t13;
    if ($[20] !== percentage) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100",
            children: [
                percentage,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 123,
            columnNumber: 11
        }, this);
        $[20] = percentage;
        $[21] = t13;
    } else {
        t13 = $[21];
    }
    let t14;
    if ($[22] !== score || $[23] !== total) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm text-gray-500 dark:text-gray-400",
            children: [
                score,
                " / ",
                total,
                " зөв"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        $[22] = score;
        $[23] = total;
        $[24] = t14;
    } else {
        t14 = $[24];
    }
    let t15;
    if ($[25] !== t13 || $[26] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex flex-col items-center justify-center",
            children: [
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[25] = t13;
        $[26] = t14;
        $[27] = t15;
    } else {
        t15 = $[27];
    }
    let t16;
    if ($[28] !== t12 || $[29] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-36 h-36 sm:w-48 sm:h-48 mx-auto mb-4 sm:mb-6",
            children: [
                t12,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[28] = t12;
        $[29] = t15;
        $[30] = t16;
    } else {
        t16 = $[30];
    }
    const t17 = passed ? "success" : "error";
    const t18 = passed ? isFinal && percentage >= 80 ? "\uD83C\uDFC6 \u0427\u0443\u0445\u0430\u043B \u0430\u043C\u0436\u0438\u043B\u0442!" : "\u0421\u0430\u0439\u043D \u0431\u0430\u0439\u043D\u0430" : "\u0414\u0430\u0445\u0438\u043D \u0434\u0430\u0432\u0442";
    let t19;
    if ($[31] !== t17 || $[32] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: t17,
            size: "lg",
            children: t18
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 160,
            columnNumber: 11
        }, this);
        $[31] = t17;
        $[32] = t18;
        $[33] = t19;
    } else {
        t19 = $[33];
    }
    let t20;
    if ($[34] !== isFinal || $[35] !== percentage) {
        t20 = isFinal && percentage >= 80 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "warning",
            size: "lg",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                    className: "w-4 h-4 mr-1",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 169,
                    columnNumber: 77
                }, this),
                "Халгас алдарт"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 169,
            columnNumber: 42
        }, this);
        $[34] = isFinal;
        $[35] = percentage;
        $[36] = t20;
    } else {
        t20 = $[36];
    }
    let t21;
    if ($[37] !== t19 || $[38] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center gap-4",
            children: [
                t19,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[37] = t19;
        $[38] = t20;
        $[39] = t21;
    } else {
        t21 = $[39];
    }
    let t22;
    if ($[40] !== t16 || $[41] !== t21 || $[42] !== t8) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "elevated",
            padding: "lg",
            className: "text-center",
            children: [
                t8,
                t16,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 187,
            columnNumber: 11
        }, this);
        $[40] = t16;
        $[41] = t21;
        $[42] = t8;
        $[43] = t22;
    } else {
        t22 = $[43];
    }
    let t23;
    if ($[44] !== sectionBreakdown) {
        t23 = sectionBreakdown && Object.keys(sectionBreakdown).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "lg",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                            className: "w-5 h-5 text-primary",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                            lineNumber: 197,
                            columnNumber: 209
                        }, this),
                        "Сэдэвийн үр дүн"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 197,
                    columnNumber: 113
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
                    children: Object.entries(sectionBreakdown).map(_ResultsSummaryAnonymous)
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 197,
                    columnNumber: 291
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 197,
            columnNumber: 75
        }, this);
        $[44] = sectionBreakdown;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    let t24;
    if ($[46] !== missedOnly || $[47] !== onRetryAll) {
        t24 = missedOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "secondary",
            onClick: onRetryAll,
            className: "flex-1 sm:flex-none",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                    className: "w-4 h-4 mr-2",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 205,
                    columnNumber: 106
                }, this),
                "Бүгдийг дахин эхлэх"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 205,
            columnNumber: 25
        }, this);
        $[46] = missedOnly;
        $[47] = onRetryAll;
        $[48] = t24;
    } else {
        t24 = $[48];
    }
    let t25;
    if ($[49] !== missedOnly || $[50] !== onRetryAll || $[51] !== onRetryMissed || $[52] !== score || $[53] !== total) {
        t25 = !missedOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                score < total && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "primary",
                    onClick: onRetryMissed,
                    className: "flex-1 sm:flex-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                            className: "w-4 h-4 mr-2",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                            lineNumber: 214,
                            columnNumber: 128
                        }, this),
                        "Алдаатай асуултууд л (",
                        total - score,
                        ")"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 214,
                    columnNumber: 46
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "secondary",
                    onClick: onRetryAll,
                    className: "flex-1 sm:flex-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                            className: "w-4 h-4 mr-2",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                            lineNumber: 214,
                            columnNumber: 312
                        }, this),
                        "Бүгдийг дахин эхлэх"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 214,
                    columnNumber: 231
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 214,
            columnNumber: 26
        }, this);
        $[49] = missedOnly;
        $[50] = onRetryAll;
        $[51] = onRetryMissed;
        $[52] = score;
        $[53] = total;
        $[54] = t25;
    } else {
        t25 = $[54];
    }
    let t26;
    if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
            className: "w-4 h-4 mr-2",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 226,
            columnNumber: 11
        }, this);
        $[55] = t26;
    } else {
        t26 = $[55];
    }
    let t27;
    if ($[56] !== onBackToList) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "ghost",
            onClick: onBackToList,
            className: "flex-1 sm:flex-none",
            children: [
                t26,
                "Шалгууруудын жагсаалт"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 233,
            columnNumber: 11
        }, this);
        $[56] = onBackToList;
        $[57] = t27;
    } else {
        t27 = $[57];
    }
    let t28;
    if ($[58] !== t24 || $[59] !== t25 || $[60] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col sm:flex-row gap-3 justify-center",
            children: [
                t24,
                t25,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[58] = t24;
        $[59] = t25;
        $[60] = t27;
        $[61] = t28;
    } else {
        t28 = $[61];
    }
    let t29;
    if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    className: "w-5 h-5 text-primary",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 251,
                    columnNumber: 107
                }, this),
                "Асуултын дэлгэрэнгүй"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 251,
            columnNumber: 11
        }, this);
        $[62] = t29;
    } else {
        t29 = $[62];
    }
    let t30;
    if ($[63] !== answers || $[64] !== questions) {
        let t31;
        if ($[66] !== answers) {
            t31 = ({
                "ResultsSummary[questions.map()]": (question, idx)=>{
                    const userAnswer = answers[idx];
                    const isCorrect = checkAnswer(question, userAnswer);
                    const isAnswered = userAnswer !== null && userAnswer !== undefined;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `p-3 rounded-lg border ${isCorrect ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" : isAnswered ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800" : "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${\n                    isCorrect\n                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'\n                      : isAnswered\n                      ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'\n                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'\n                  }",
                                    children: idx + 1
                                }, void 0, false, {
                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                    lineNumber: 265,
                                    columnNumber: 359
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-gray-900 dark:text-gray-100 truncate",
                                            children: question.question
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                            lineNumber: 265,
                                            columnNumber: 875
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "Слайд #",
                                                        question.slideRef
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 1062
                                                }, this),
                                                isAnswered && !isCorrect && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-red-500",
                                                    children: "• Буруу"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 1130
                                                }, this),
                                                isCorrect && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-green-500",
                                                    children: "• Зөв"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 1190
                                                }, this),
                                                !isAnswered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400",
                                                    children: "• Хариулахгүй"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 1252
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                            lineNumber: 265,
                                            columnNumber: 975
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                    lineNumber: 265,
                                    columnNumber: 843
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                            lineNumber: 265,
                            columnNumber: 319
                        }, this)
                    }, question.id, false, {
                        fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                        lineNumber: 265,
                        columnNumber: 18
                    }, this);
                }
            })["ResultsSummary[questions.map()]"];
            $[66] = answers;
            $[67] = t31;
        } else {
            t31 = $[67];
        }
        t30 = questions.map(t31);
        $[63] = answers;
        $[64] = questions;
        $[65] = t30;
    } else {
        t30 = $[65];
    }
    let t31;
    if ($[68] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "lg",
            children: [
                t29,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-3 max-h-96 overflow-y-auto",
                    children: t30
                }, void 0, false, {
                    fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                    lineNumber: 282,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[68] = t30;
        $[69] = t31;
    } else {
        t31 = $[69];
    }
    let t32;
    let t33;
    if ($[70] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
            className: "w-6 h-6 text-primary flex-shrink-0",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 291,
            columnNumber: 11
        }, this);
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-medium text-gray-900 dark:text-gray-100",
            children: "Санал болгох:"
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 292,
            columnNumber: 11
        }, this);
        $[70] = t32;
        $[71] = t33;
    } else {
        t32 = $[70];
        t33 = $[71];
    }
    let t34;
    if ($[72] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            variant: "outlined",
            padding: "md",
            className: "bg-primary/5 border-primary/20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    t32,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            t33,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-600 dark:text-gray-400",
                                children: [
                                    "Буруу хариулт өгсөн асуултуудын слайдуудыг ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/study",
                                        className: "text-primary hover:underline font-medium",
                                        children: "Сургалт"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                        lineNumber: 301,
                                        columnNumber: 247
                                    }, this),
                                    " хэсгээс дахин уншина уу."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                                lineNumber: 301,
                                columnNumber: 148
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                        lineNumber: 301,
                        columnNumber: 138
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                lineNumber: 301,
                columnNumber: 92
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 301,
            columnNumber: 11
        }, this);
        $[72] = t34;
    } else {
        t34 = $[72];
    }
    let t35;
    if ($[73] !== t22 || $[74] !== t23 || $[75] !== t28 || $[76] !== t31) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6 animate-fade-in",
            children: [
                t22,
                t23,
                t28,
                t31,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
            lineNumber: 308,
            columnNumber: 11
        }, this);
        $[73] = t22;
        $[74] = t23;
        $[75] = t28;
        $[76] = t31;
        $[77] = t35;
    } else {
        t35 = $[77];
    }
    return t35;
}
_c = ResultsSummary;
function _ResultsSummaryAnonymous(t0) {
    const [sectionId_0, data] = t0;
    const percent = data.total > 0 ? Math.round(data.correct / data.total * 100) : 0;
    const sectionNum = sectionId_0.replace("section", "");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-medium text-gray-600 dark:text-gray-400 mb-1",
                children: [
                    sectionNum,
                    ". сэдэв"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                lineNumber: 323,
                columnNumber: 103
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-lg font-bold text-gray-900 dark:text-gray-100",
                children: [
                    data.correct,
                    "/",
                    data.total
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                lineNumber: 323,
                columnNumber: 199
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ProgressBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProgressBar"], {
                value: percent,
                size: "sm",
                showLabel: false,
                color: percent >= 70 ? "success" : "error",
                className: "mt-1"
            }, void 0, false, {
                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                lineNumber: 323,
                columnNumber: 296
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-gray-500 dark:text-gray-400 mt-1",
                children: [
                    percent,
                    "%"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
                lineNumber: 323,
                columnNumber: 416
            }, this)
        ]
    }, sectionId_0, true, {
        fileName: "[project]/src/components/quiz/ResultsSummary.tsx",
        lineNumber: 323,
        columnNumber: 10
    }, this);
}
function checkAnswer(question, userAnswer) {
    if (userAnswer === null || userAnswer === undefined) return false;
    // Use shuffled correct index map if available (for shuffled questions)
    const correctForDisplay = question.correctIndexMap ?? question.correct;
    if (question.type === 'true_false') {
        return userAnswer === correctForDisplay;
    }
    if (question.type === 'multi_select') {
        const correctArray = Array.isArray(correctForDisplay) ? correctForDisplay : [];
        const answerArray = Array.isArray(userAnswer) ? userAnswer : [];
        if (answerArray.length !== correctArray.length) return false;
        return answerArray.every((ans)=>correctArray.includes(ans)) && correctArray.every((c)=>answerArray.includes(c));
    }
    return userAnswer === correctForDisplay;
}
var _c;
__turbopack_context__.k.register(_c, "ResultsSummary");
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
}),"[project]/src/hooks/useQuiz.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useQuiz",
    ()=>useQuiz
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useShuffle.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
// Quiz state management hook - loads questions and manages quiz state
'use client';
;
;
let questionsCache = {};
async function loadQuestionsData(sectionId) {
    if (questionsCache[sectionId]) {
        return questionsCache[sectionId];
    }
    try {
        const response = await fetch('/data/questions.json');
        if (!response.ok) throw new Error('Failed to load questions');
        const data = await response.json();
        let questions;
        if (sectionId === 'final') {
            // For final quiz, get 15 random questions from all sections
            const allQuestions = data.questions;
            const shuffled = [
                ...allQuestions
            ].sort(()=>Math.random() - 0.5);
            questions = shuffled.slice(0, 15);
        } else {
            // For section quiz, filter questions by section property
            questions = data.questions.filter((q)=>q.section === sectionId);
        }
        questionsCache[sectionId] = questions;
        return questions;
    } catch (error) {
        console.error('Error loading questions:', error);
        return [];
    }
}
function useQuiz() {
    _s();
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSubmitted, setIsSubmitted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFeedback, setShowFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [missedOnly, setMissedOnly] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [missedQuestionIds, setMissedQuestionIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [sectionId, setSectionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const currentQuestion = questions[currentIndex] || null;
    const isLastQuestion = currentIndex === questions.length - 1;
    const progress = questions.length > 0 ? (currentIndex + 1) / questions.length * 100 : 0;
    // Load questions for a section
    const loadQuestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[loadQuestions]": async (newSectionId, missedIds)=>{
            setLoading(true);
            try {
                let loadedQuestions = await loadQuestionsData(newSectionId);
                if (missedIds && missedIds.length > 0) {
                    loadedQuestions = loadedQuestions.filter({
                        "useQuiz.useCallback[loadQuestions]": (q)=>missedIds.includes(q.id)
                    }["useQuiz.useCallback[loadQuestions]"]);
                }
                const shuffled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shuffleQuestions"])(loadedQuestions);
                setQuestions(shuffled);
                setSectionId(newSectionId);
                setCurrentIndex(0);
                setAnswers(Array(shuffled.length).fill(null));
                setIsSubmitted(false);
                setShowFeedback(false);
                setMissedOnly(!!missedIds && missedIds.length > 0);
                setMissedQuestionIds([]);
            } finally{
                setLoading(false);
            }
        }
    }["useQuiz.useCallback[loadQuestions]"], []);
    // Submit answer for current question
    const submitAnswer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[submitAnswer]": (answer)=>{
            if (isSubmitted || !currentQuestion) return;
            setAnswers({
                "useQuiz.useCallback[submitAnswer]": (prev)=>{
                    const next = [
                        ...prev
                    ];
                    next[currentIndex] = answer;
                    return next;
                }
            }["useQuiz.useCallback[submitAnswer]"]);
            setShowFeedback(true);
        }
    }["useQuiz.useCallback[submitAnswer]"], [
        currentIndex,
        currentQuestion,
        isSubmitted
    ]);
    // Set answer without showing feedback (for navigation)
    const setAnswer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[setAnswer]": (index, answer_0)=>{
            if (isSubmitted) return;
            setAnswers({
                "useQuiz.useCallback[setAnswer]": (prev_0)=>{
                    const next_0 = [
                        ...prev_0
                    ];
                    next_0[index] = answer_0;
                    return next_0;
                }
            }["useQuiz.useCallback[setAnswer]"]);
        }
    }["useQuiz.useCallback[setAnswer]"], [
        isSubmitted
    ]);
    // Navigate to next question
    const goToNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[goToNext]": ()=>{
            if (currentIndex < questions.length - 1) {
                setCurrentIndex({
                    "useQuiz.useCallback[goToNext]": (i)=>i + 1
                }["useQuiz.useCallback[goToNext]"]);
                setShowFeedback(false);
            }
        }
    }["useQuiz.useCallback[goToNext]"], [
        currentIndex,
        questions.length
    ]);
    // Navigate to previous question
    const goToPrevious = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[goToPrevious]": ()=>{
            if (currentIndex > 0) {
                setCurrentIndex({
                    "useQuiz.useCallback[goToPrevious]": (i_0)=>i_0 - 1
                }["useQuiz.useCallback[goToPrevious]"]);
                setShowFeedback(false);
            }
        }
    }["useQuiz.useCallback[goToPrevious]"], [
        currentIndex
    ]);
    // Submit entire quiz
    const submitQuiz = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[submitQuiz]": ()=>{
            if (isSubmitted) return;
            let correctCount = 0;
            const correctIndices = [];
            const incorrectIndices = [];
            const missed = [];
            questions.forEach({
                "useQuiz.useCallback[submitQuiz]": (q, i_1)=>{
                    const answer_1 = answers[i_1];
                    const correct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnswerCorrect"])(q, answer_1);
                    if (correct) {
                        correctCount++;
                        correctIndices.push(i_1);
                    } else {
                        incorrectIndices.push(i_1);
                        missed.push(q.id);
                    }
                }
            }["useQuiz.useCallback[submitQuiz]"]);
            const percentage = questions.length > 0 ? Math.round(correctCount / questions.length * 100) : 0;
            const result = {
                score: correctCount,
                total: questions.length,
                percentage,
                correctIndices,
                incorrectIndices,
                missedQuestionIds: missed
            };
            setMissedQuestionIds(missed);
            setIsSubmitted(true);
            setShowFeedback(false);
            return result;
        }
    }["useQuiz.useCallback[submitQuiz]"], [
        questions,
        answers,
        isSubmitted
    ]);
    // Retry missed questions only
    const retryMissed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[retryMissed]": ()=>{
            if (missedQuestionIds.length === 0) return;
            loadQuestions(sectionId, missedQuestionIds);
        }
    }["useQuiz.useCallback[retryMissed]"], [
        missedQuestionIds,
        sectionId,
        loadQuestions
    ]);
    // Reset quiz state
    const resetQuiz = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuiz.useCallback[resetQuiz]": ()=>{
            setCurrentIndex(0);
            setAnswers(Array(questions.length).fill(null));
            setIsSubmitted(false);
            setShowFeedback(false);
            setMissedOnly(false);
            setMissedQuestionIds([]);
        }
    }["useQuiz.useCallback[resetQuiz]"], [
        questions.length
    ]);
    // Calculate score breakdown by section (for final quiz)
    const sectionBreakdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuiz.useMemo[sectionBreakdown]": ()=>{
            if (sectionId !== 'final') return undefined;
            const breakdown = {};
            questions.forEach({
                "useQuiz.useMemo[sectionBreakdown]": (q_0, i_2)=>{
                    const answer_2 = answers[i_2];
                    const correct_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnswerCorrect"])(q_0, answer_2);
                    if (!breakdown[q_0.section]) {
                        breakdown[q_0.section] = {
                            correct: 0,
                            total: 0,
                            percentage: 0
                        };
                    }
                    breakdown[q_0.section].total++;
                    if (correct_0) breakdown[q_0.section].correct++;
                }
            }["useQuiz.useMemo[sectionBreakdown]"]);
            Object.keys(breakdown).forEach({
                "useQuiz.useMemo[sectionBreakdown]": (section)=>{
                    const { correct: correct_1, total } = breakdown[section];
                    breakdown[section].percentage = total > 0 ? Math.round(correct_1 / total * 100) : 0;
                }
            }["useQuiz.useMemo[sectionBreakdown]"]);
            return breakdown;
        }
    }["useQuiz.useMemo[sectionBreakdown]"], [
        questions,
        answers,
        sectionId
    ]);
    // Get feedback for current question
    const currentFeedback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuiz.useMemo[currentFeedback]": ()=>{
            if (!currentQuestion || !showFeedback) return null;
            const answer_3 = answers[currentIndex];
            const correct_2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnswerCorrect"])(currentQuestion, answer_3);
            const correctTexts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCorrectAnswerText"])(currentQuestion);
            return {
                isCorrect: correct_2,
                explanation: currentQuestion.explanation,
                slideRef: currentQuestion.slideRef,
                correctAnswers: correctTexts,
                userAnswer: answer_3
            };
        }
    }["useQuiz.useMemo[currentFeedback]"], [
        currentQuestion,
        showFeedback,
        answers,
        currentIndex
    ]);
    // Calculate score
    const score = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuiz.useMemo[score]": ()=>{
            if (!isSubmitted) return 0;
            return questions.reduce({
                "useQuiz.useMemo[score]": (count, q_1, i_3)=>{
                    return count + ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useShuffle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAnswerCorrect"])(q_1, answers[i_3]) ? 1 : 0);
                }
            }["useQuiz.useMemo[score]"], 0);
        }
    }["useQuiz.useMemo[score]"], [
        questions,
        answers,
        isSubmitted
    ]);
    const total_0 = questions.length;
    const percentage_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuiz.useMemo[percentage_0]": ()=>{
            if (!isSubmitted || total_0 === 0) return 0;
            return Math.round(score / total_0 * 100);
        }
    }["useQuiz.useMemo[percentage_0]"], [
        score,
        total_0,
        isSubmitted
    ]);
    return {
        // State
        questions,
        currentIndex,
        currentQuestion,
        answers,
        isSubmitted,
        showFeedback,
        missedOnly,
        isLastQuestion,
        progress,
        score,
        total: total_0,
        percentage: percentage_0,
        missedQuestionIds,
        sectionBreakdown,
        currentFeedback,
        // Actions
        loadQuestions,
        submitAnswer,
        goToNext,
        goToPrevious,
        submitQuiz,
        retryMissed,
        resetQuiz,
        setAnswer,
        setShowFeedback,
        setCurrentIndex
    };
}
_s(useQuiz, "433n7esNPZWWSgZMqBbbeXe/DfI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/hooks/useShuffle.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getCorrectAnswerText",
    ()=>getCorrectAnswerText,
    "isAnswerCorrect",
    ()=>isAnswerCorrect,
    "shuffleArray",
    ()=>shuffleArray,
    "shuffleOptions",
    ()=>shuffleOptions,
    "shuffleQuestions",
    ()=>shuffleQuestions,
    "useShuffledQuestions",
    ()=>useShuffledQuestions
]);
// Fisher-Yates shuffle utilities for questions and options
'use client';
function shuffleArray(array) {
    const result = [
        ...array
    ];
    for(let i = result.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [
            result[j],
            result[i]
        ];
    }
    return result;
}
function shuffleOptions(options, correct, type) {
    if (type === 'true_false' || !options || options.length <= 1) {
        return {
            shuffledOptions: options,
            correctIndexMap: correct
        };
    }
    // For non-true_false types, correct should be number | number[]
    const numericCorrect = correct;
    const indices = options.map((_, i)=>i);
    const shuffledIndices = shuffleArray(indices);
    const shuffledOptions = shuffledIndices.map((i)=>options[i]);
    // Map original correct index(es) to new position(s)
    const correctArray = Array.isArray(numericCorrect) ? numericCorrect : [
        numericCorrect
    ];
    const correctIndexMap = correctArray.map((origIndex)=>shuffledIndices.indexOf(origIndex));
    return {
        shuffledOptions,
        correctIndexMap: correctArray.length === 1 ? correctIndexMap[0] : correctIndexMap
    };
}
function shuffleQuestions(questions) {
    const shuffledQuestions = shuffleArray(questions);
    return shuffledQuestions.map((q)=>{
        if (q.options && q.type !== 'true_false') {
            const { shuffledOptions, correctIndexMap } = shuffleOptions(q.options, q.correct, q.type);
            return {
                ...q,
                shuffledOptions,
                correctIndexMap
            };
        }
        return {
            ...q,
            shuffledOptions: q.options,
            correctIndexMap: q.correct
        };
    });
}
function isAnswerCorrect(question, answer) {
    if (answer === null) return false;
    const correct = question.correctIndexMap ?? question.correct;
    if (question.type === 'true_false') {
        return answer === correct;
    }
    if (question.type === 'multi_select') {
        const correctArray = Array.isArray(correct) ? correct : [
            correct
        ];
        const answerArray = Array.isArray(answer) ? answer : [
            answer
        ];
        if (correctArray.length !== answerArray.length) return false;
        return correctArray.every((c)=>answerArray.includes(c)) && answerArray.every((a)=>correctArray.includes(a));
    }
    // multiple_choice, scenario
    return answer === correct;
}
function getCorrectAnswerText(question) {
    const options = question.shuffledOptions ?? question.options ?? [];
    const correct = question.correctIndexMap ?? question.correct;
    if (question.type === 'true_false') {
        return [
            typeof correct === 'boolean' ? correct ? 'Үнэн' : 'Худал' : 'Худал'
        ];
    }
    // For non-true_false types, correct should be number | number[]
    const numericCorrect = correct;
    if (question.type === 'multi_select') {
        const correctArray = Array.isArray(numericCorrect) ? numericCorrect : [
            numericCorrect
        ];
        return correctArray.map((i)=>options[i]).filter(Boolean);
    }
    // multiple_choice, scenario
    const correctIndex = Array.isArray(numericCorrect) ? numericCorrect[0] : numericCorrect;
    return [
        options[correctIndex]
    ].filter(Boolean);
}
function useShuffledQuestions(questions) {
    // This would be used with useMemo in a component
    return shuffleQuestions(questions);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0i_hfwp2v-sur._.js.map