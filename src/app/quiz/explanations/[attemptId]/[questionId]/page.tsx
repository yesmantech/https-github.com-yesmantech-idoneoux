
"use client";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";

interface RichAnswer {
    questionId: string;
    text: string;
    subjectId: string;
    subjectName: string;
    selectedOption: string | null;
    correctOption: string | null;
    isCorrect: boolean;
    isSkipped: boolean;
    options: { a: string; b: string; c: string; d: string };
}

interface QuestionDetails {
    id: string;
    explanation: string | null;
    image_url: string | null;
}

export default function ExplanationPage() {
    const { attemptId, questionId } = useParams<{ attemptId: string; questionId: string }>();
    const navigate = useNavigate();

    const [attempt, setAttempt] = useState<any>(null);
    const [currentAnswer, setCurrentAnswer] = useState<RichAnswer | null>(null);
    const [questionDetails, setQuestionDetails] = useState<QuestionDetails | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!attemptId) return;
        const load = async () => {
            const { data } = await supabase.from("quiz_attempts").select("*").eq("id", attemptId).single();
            if (data) setAttempt(data);
        };
        load();
    }, [attemptId]);

    useEffect(() => {
        if (!attempt || !questionId) return;

        const ans = attempt.answers.find((a: any) => a.questionId === questionId);
        setCurrentAnswer(ans || null);

        if (ans) {
            const fetchQ = async () => {
                const { data } = await supabase
                    .from("questions")
                    .select("id, explanation, image_url")
                    .eq("id", ans.questionId)
                    .single();

                if (data) setQuestionDetails(data as any);
                setLoading(false);
            };
            fetchQ();
        } else {
            setLoading(false);
        }
    }, [attempt, questionId]);

    const goToNextError = () => {
        if (!attempt) return;
        const errors = attempt.answers.filter((a: any) => !a.isCorrect);
        const currentIndex = errors.findIndex((a: any) => a.questionId === questionId);

        if (currentIndex !== -1 && currentIndex < errors.length - 1) {
            navigate(`/quiz/explanations/${attemptId}/${errors[currentIndex + 1].questionId}`);
        } else {
            navigate(`/quiz/results/${attemptId}`);
        }
    };

    const goToPrevError = () => {
        if (!attempt) return;
        const errors = attempt.answers.filter((a: any) => !a.isCorrect);
        const currentIndex = errors.findIndex((a: any) => a.questionId === questionId);

        if (currentIndex > 0) {
            navigate(`/quiz/explanations/${attemptId}/${errors[currentIndex - 1].questionId}`);
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center bg-surface-50"><div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div></div>;
    if (!currentAnswer) return <div className="p-8 text-center text-slate-500">Domanda non trovata.</div>;

    const explanation = questionDetails?.explanation;

    return (
        <div className="min-h-screen bg-surface-50 text-slate-900 pb-32">
            {/* Header */}
            <div className="h-16 px-6 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
                <button
                    onClick={() => navigate(`/quiz/results/${attemptId}`)}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm bg-surface-100 px-3 py-1.5 rounded-full transition-colors"
                >
                    ← Risultati
                </button>
                <div className="font-bold text-slate-900">Revisione</div>
                <div className="w-20" /> 
            </div>

            <div className="max-w-3xl mx-auto px-4 lg:px-8 py-8">

                {/* Question Card */}
                <div className="mb-8">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <span className="bg-white border border-slate-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400 shadow-sm">
                            {currentAnswer.subjectName}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm border ${currentAnswer.isCorrect 
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                            : currentAnswer.isSkipped 
                                ? "bg-slate-50 text-slate-500 border-slate-100" 
                                : "bg-rose-50 text-rose-600 border-rose-100"}`}>
                            {currentAnswer.isCorrect ? "Corretta" : currentAnswer.isSkipped ? "Omessa" : "Errata"}
                        </span>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-center text-slate-900 leading-snug text-balance">
                        {currentAnswer.text}
                    </h1>
                </div>

                {/* Options Grid */}
                <div className="space-y-3 mb-10">
                    {['a', 'b', 'c', 'd'].map(optKey => {
                        const text = (currentAnswer.options as any)[optKey];
                        const isSelected = currentAnswer.selectedOption === optKey;
                        // Determine correct from normalized DB (mock logic for display)
                        // In reality runner logic normalizes it. We assume normalized here or pass it.
                        // For display, we usually check `currentAnswer.correctOption`
                        const isCorrect = currentAnswer.correctOption === optKey; 

                        let containerClass = "bg-white border border-slate-200 text-slate-600 opacity-60";
                        let ringClass = "border-slate-200 text-slate-400";

                        if (isCorrect) {
                            containerClass = "bg-emerald-50 border-emerald-500 text-emerald-800 opacity-100 shadow-md ring-1 ring-emerald-500";
                            ringClass = "bg-emerald-500 border-emerald-500 text-white";
                        } else if (isSelected) {
                            containerClass = "bg-rose-50 border-rose-500 text-rose-800 opacity-100 shadow-md ring-1 ring-rose-500";
                            ringClass = "bg-rose-500 border-rose-500 text-white";
                        }

                        return (
                            <div key={optKey} className={`p-5 rounded-2xl flex items-center gap-5 transition-all ${containerClass}`}>
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 shrink-0 ${ringClass}`}>
                                    {optKey.toUpperCase()}
                                </span>
                                <span className="font-medium text-lg">{text}</span>
                                {isCorrect && <div className="ml-auto text-emerald-600 text-xl">✓</div>}
                                {isSelected && !isCorrect && <div className="ml-auto text-rose-500 text-xl">✕</div>}
                            </div>
                        )
                    })}
                </div>

                {/* Explanation Block */}
                <div className="bg-blue-50/50 rounded-[32px] p-8 border border-blue-100/50 shadow-sm">
                    <h3 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <span className="text-lg">💡</span> Spiegazione
                    </h3>
                    <div className="prose prose-blue prose-lg leading-relaxed text-slate-700">
                        {explanation ? (
                            <div dangerouslySetInnerHTML={{ __html: explanation }} />
                        ) : (
                            <p className="italic opacity-60">Spiegazione non disponibile per questa domanda.</p>
                        )}
                    </div>
                </div>

            </div>

            {/* Footer Navigation */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-100 flex items-center justify-center gap-4 z-40">
                <button
                    onClick={goToPrevError}
                    className="px-6 py-3.5 rounded-full border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                    ← Precedente
                </button>
                <button
                    onClick={goToNextError}
                    className="px-8 py-3.5 rounded-full bg-slate-900 text-white font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-slate-200"
                >
                    Prossimo Errore →
                </button>
            </div>
        </div>
    );
}
