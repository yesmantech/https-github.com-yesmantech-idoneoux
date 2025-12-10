"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";

// Layout Imports
import QuizLayout from "@/components/quiz/QuizLayout";
import QuizHeader from "@/components/quiz/QuizHeader";
import QuizSidebar from "@/components/quiz/QuizSidebar";
import MobileQuestionDrawer from "@/components/quiz/MobileQuestionDrawer";

// Types
type RichAnswer = {
    questionId: string;
    text: string;
    subjectId: string;
    subjectName: string;
    selectedOption: string | null;
    correctOption: string | null;
    isCorrect: boolean;
    isSkipped: boolean;
    isLocked?: boolean;
    explanation?: string | null;
    options: { a: string; b: string; c: string; d: string };
};

// Helper
function normalizeDBAnswer(val: string | null | undefined): string | null {
    if (!val) return null;
    return val.replace(/[.,:;()\[\]]/g, "").trim().toLowerCase();
}

export default function QuizRunnerPage() {
    const { attemptId } = useParams<{ attemptId: string }>();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Config
    const timeLimitParam = searchParams.get("time");
    const pointsCorrect = parseFloat(searchParams.get("correct") || "1");
    const pointsWrong = parseFloat(searchParams.get("wrong") || "0");
    const pointsBlank = parseFloat(searchParams.get("blank") || "0");

    // State
    const [loading, setLoading] = useState(true);
    const [answering, setAnswering] = useState<RichAnswer[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [finished, setFinished] = useState(false);
    const [isMobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    // Modes
    const [instantCheck, setInstantCheck] = useState(false);
    const [autoNext, setAutoNext] = useState(false);
    const [quizConfig, setQuizConfig] = useState<{
        useCustomPassThreshold: boolean;
        minCorrectForPass: number | null;
    } | null>(null);

    const answeringRef = useRef<RichAnswer[]>([]);

    useEffect(() => {
        answeringRef.current = answering;
    }, [answering]);

    // Load Data
    useEffect(() => {
        if (!attemptId) return;

        const load = async () => {
            const { data } = await supabase.from("quiz_attempts").select("*").eq("id", attemptId).single();
            if (data) {
                let loadedAnswers = Array.isArray(data.answers) ? data.answers : [];
                
                const localBackup = localStorage.getItem(`quiz_progress_${attemptId}`);
                if (localBackup) {
                    try {
                        const parsed = JSON.parse(localBackup);
                        if (Array.isArray(parsed) && parsed.length === loadedAnswers.length) {
                            loadedAnswers = parsed;
                        }
                    } catch (e) { console.error(e); }
                }

                // Hydrate explanations
                const qIds = loadedAnswers.map((a: any) => a.questionId);
                if (qIds.length > 0) {
                    const { data: freshQuestions } = await supabase
                        .from('questions')
                        .select('id, explanation')
                        .in('id', qIds);

                    if (freshQuestions) {
                        loadedAnswers = loadedAnswers.map((a: any) => {
                            const fresh = freshQuestions.find(q => q.id === a.questionId);
                            return { ...a, explanation: fresh?.explanation || null };
                        });
                    }
                }

                setAnswering(loadedAnswers);
                answeringRef.current = loadedAnswers;

                const { data: quizData } = await supabase
                    .from('quizzes')
                    .select('use_custom_pass_threshold, min_correct_for_pass')
                    .eq('id', data.quiz_id)
                    .single();

                if (quizData) {
                    setQuizConfig({
                        useCustomPassThreshold: quizData.use_custom_pass_threshold,
                        minCorrectForPass: quizData.min_correct_for_pass
                    });
                }
            }
            setLoading(false);
        };
        load();
    }, [attemptId]);

    // Timer
    const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

    useEffect(() => {
        if (timeLimitParam) {
            const minutes = parseFloat(timeLimitParam);
            if (minutes > 0) setRemainingSeconds(Math.ceil(minutes * 60));
            else setRemainingSeconds(null);
        }
    }, [timeLimitParam]);

    useEffect(() => {
        if (remainingSeconds === null || finished) return;
        if (remainingSeconds <= 0) {
            handleFinish();
            return;
        }
        const timer = setInterval(() => {
            setRemainingSeconds(p => (p !== null && p > 0 ? p - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [remainingSeconds, finished]);

    // Auto Next
    useEffect(() => {
        if (!autoNext || finished) return;
        const currentAns = answering[currentIndex];
        if (currentAns?.selectedOption) {
            const delay = instantCheck ? 1500 : 400;
            const timeout = setTimeout(() => {
                if (currentIndex < answering.length - 1) {
                    setCurrentIndex(p => p + 1);
                }
            }, delay);
            return () => clearTimeout(timeout);
        }
    }, [answering, currentIndex, autoNext, instantCheck, finished]);

    const handleSelect = useCallback((opt: string) => {
        if (finished) return;
        const currentList = answeringRef.current.length > 0 ? answeringRef.current : answering;
        const currentQ = currentList[currentIndex];
        if (!currentQ || currentQ.isLocked) return;

        const nextList = [...currentList];
        const normalizedCorrect = normalizeDBAnswer(currentQ.correctOption);
        const shouldLock = instantCheck;

        nextList[currentIndex] = {
            ...currentQ,
            selectedOption: opt,
            isCorrect: opt === normalizedCorrect,
            isSkipped: false,
            isLocked: shouldLock
        };

        answeringRef.current = nextList;
        setAnswering(nextList);

        if (attemptId) {
            localStorage.setItem(`quiz_progress_${attemptId}`, JSON.stringify(nextList));
        }
    }, [finished, currentIndex, instantCheck, attemptId, answering]);

    const handleFinish = async () => {
        if (finished || !attemptId) return;
        setFinished(true);

        let finalAnswersSource = answeringRef.current.length > 0 ? answeringRef.current : answering;
        
        let correct = 0, wrong = 0, blank = 0;
        let score = 0;

        const finalAnswers = finalAnswersSource.map(a => {
            const normalizedCorrect = normalizeDBAnswer(a.correctOption);
            const isCorrect = a.selectedOption !== null && a.selectedOption === normalizedCorrect;

            if (a.selectedOption === null) {
                blank++;
                score += pointsBlank;
            } else if (isCorrect) {
                correct++;
                score += pointsCorrect;
            } else {
                wrong++;
                score += pointsWrong;
            }

            return { ...a, isCorrect, isSkipped: a.selectedOption === null }
        });

        score = Math.round(score * 100) / 100;

        const { data: updateResult, error } = await supabase.from("quiz_attempts").update({
            finished_at: new Date().toISOString(),
            score,
            correct,
            wrong,
            blank,
            answers: finalAnswers,
            duration_seconds: remainingSeconds !== null ? (parseFloat(timeLimitParam || "0") * 60 - remainingSeconds) : 0,
            is_idoneo: quizConfig?.useCustomPassThreshold ? correct >= (quizConfig.minCorrectForPass || 0) : null,
            pass_threshold: quizConfig?.useCustomPassThreshold ? quizConfig.minCorrectForPass : null,
        }).eq("id", attemptId).select();

        if (error) {
            alert(`Errore salvataggio: ${error.message}`);
            return;
        }

        localStorage.removeItem(`quiz_progress_${attemptId}`);
        navigate(`/quiz/results/${attemptId}`);
    };

    if (loading) return (
        <div className="min-h-screen bg-surface-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
        </div>
    );

    const currentQ = answering[currentIndex];
    if (!currentQ) return <div>Errore dati</div>;
    
    const isLocked = currentQ.isLocked || false;
    const normalizedCorrect = normalizeDBAnswer(currentQ.correctOption);
    const answerMap: Record<number, any> = {};
    answering.forEach((a, i) => { if (a.selectedOption) answerMap[i] = a.selectedOption; });

    return (
        <QuizLayout
            header={
                <QuizHeader
                    title={"Prova Personalizzata"}
                    onExit={() => navigate(-1)}
                    onSettings={() => {}}
                    instantCheck={instantCheck}
                    setInstantCheck={setInstantCheck}
                    autoNext={autoNext}
                    setAutoNext={setAutoNext}
                    timerSeconds={remainingSeconds !== null ? remainingSeconds : undefined}
                    totalQuestions={answering.length}
                    currentQuestionIndex={currentIndex}
                />
            }
            sidebar={
                <QuizSidebar
                    timerSeconds={remainingSeconds || 0}
                    totalQuestions={answering.length}
                    currentQuestionIndex={currentIndex}
                    answers={answerMap}
                    onJumpToQuestion={(idx) => setCurrentIndex(idx)}
                    onTerminate={handleFinish}
                    onSave={() => alert("Salvato")}
                />
            }
        >
            <div className="flex flex-col h-full max-w-3xl mx-auto px-4 lg:px-8 py-8 lg:py-12 pb-32 lg:pb-12">
                
                {/* Meta Badge */}
                <div className="flex justify-center mb-8">
                    <span className="bg-white px-4 py-1.5 rounded-full shadow-sm text-xs font-bold uppercase tracking-widest text-slate-400 border border-slate-100">
                        {currentQ.subjectName}
                    </span>
                </div>

                {/* Question Text */}
                <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-10 leading-snug tracking-tight text-balance">
                    {currentQ.text}
                </h2>

                {/* Answers Grid */}
                <div className="space-y-3">
                    {['a', 'b', 'c', 'd'].map(optKey => {
                        const optText = (currentQ.options as any)[optKey];
                        const isSelected = currentQ.selectedOption === optKey;
                        const isDisabled = isLocked;

                        // Visual State Logic
                        let containerClass = "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:shadow-md";
                        let ringClass = "border-slate-200 text-slate-400 group-hover:border-slate-300";
                        let textClass = "font-medium";

                        if (isSelected) {
                            containerClass = "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200 scale-[1.01]";
                            ringClass = "border-white text-white";
                            textClass = "font-bold";
                        }

                        if (isLocked) {
                            if (optKey === normalizedCorrect) {
                                containerClass = "bg-emerald-50 border-emerald-500 text-emerald-800";
                                ringClass = "bg-emerald-500 border-emerald-500 text-white";
                            } else if (isSelected) {
                                containerClass = "bg-rose-50 border-rose-500 text-rose-800";
                                ringClass = "bg-rose-500 border-rose-500 text-white";
                            } else {
                                containerClass = "bg-surface-50 border-slate-100 text-slate-400 opacity-60";
                                ringClass = "border-slate-200";
                            }
                        }

                        return (
                            <button
                                key={optKey}
                                onClick={() => !isDisabled && handleSelect(optKey)}
                                disabled={isDisabled}
                                className={`w-full p-5 rounded-2xl flex items-center gap-5 text-left transition-all duration-200 group relative overflow-hidden ${containerClass} ${isDisabled ? 'cursor-default' : 'active:scale-[0.99]'}`}
                            >
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${ringClass}`}>
                                    {optKey.toUpperCase()}
                                </span>
                                <span className={`text-lg ${textClass}`}>{optText}</span>
                                
                                {/* Status Icon for Instant Check */}
                                {isLocked && optKey === normalizedCorrect && (
                                    <div className="absolute right-5 text-emerald-600">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                )}
                                {isLocked && isSelected && optKey !== normalizedCorrect && (
                                    <div className="absolute right-5 text-rose-500">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                    </div>
                                )}
                            </button>
                        )
                    })}
                </div>

                {/* Inline Explanation */}
                {isLocked && instantCheck && (currentQ as any).explanation && (
                    <div className="mt-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-soft animate-fade-in">
                        <h3 className="text-xs uppercase tracking-widest font-bold text-primary mb-3 flex items-center gap-2">
                            <span className="text-lg">💡</span> Spiegazione
                        </h3>
                        <div className="text-slate-600 leading-relaxed">
                            {(currentQ as any).explanation}
                        </div>
                    </div>
                )}

                {/* Bottom Bar (Mobile/Tablet Fixed) */}
                <div className="fixed lg:static bottom-0 left-0 right-0 p-4 lg:p-0 bg-white/90 backdrop-blur-lg lg:bg-transparent border-t lg:border-none border-slate-200 mt-auto z-40 lg:mt-12">
                    <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
                        
                        <button
                            onClick={() => setMobileDrawerOpen(true)}
                            className="lg:hidden p-3 bg-surface-100 rounded-xl text-slate-500"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>

                        <div className="flex gap-4 flex-1 justify-end">
                            <button
                                onClick={() => setCurrentIndex(p => Math.max(0, p - 1))}
                                disabled={currentIndex === 0}
                                className={`px-6 py-3.5 rounded-full font-bold transition-all ${currentIndex === 0 ? 'text-slate-300 bg-transparent' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}
                            >
                                Indietro
                            </button>

                            <button
                                onClick={() => setCurrentIndex(p => Math.min(answering.length - 1, p + 1))}
                                disabled={currentIndex === answering.length - 1}
                                className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-full shadow-lg shadow-slate-200 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:transform-none"
                            >
                                Successiva
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <MobileQuestionDrawer
                isOpen={isMobileDrawerOpen}
                onClose={() => setMobileDrawerOpen(false)}
                totalQuestions={answering.length}
                currentQuestionIndex={currentIndex}
                answers={answerMap}
                onJumpToQuestion={(idx) => setCurrentIndex(idx)}
                onTerminate={handleFinish}
            />

        </QuizLayout>
    );
}