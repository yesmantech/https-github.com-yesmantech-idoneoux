"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { xpService } from "@/lib/xpService"; 

// Components
import ResultHero from "@/components/quiz/results/ResultHero";
import ResultStats from "@/components/quiz/results/ResultStats";
import ResultQuestionList from "@/components/quiz/results/ResultQuestionList";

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
    isLocked?: boolean;
}

interface AttemptData {
    id: string;
    user_id: string;
    quiz_id: string;
    score: number;
    total_questions: number;
    correct: number;
    wrong: number;
    blank: number;
    answers: RichAnswer[];
    is_idoneo: boolean | null;
    pass_threshold: number | null;
}

export default function QuizResultsPage() {
    const { attemptId } = useParams<{ attemptId: string }>();
    const navigate = useNavigate();
    const [attempt, setAttempt] = useState<AttemptData | null>(null);
    const [loading, setLoading] = useState(true);
    const [processingReview, setProcessingReview] = useState(false);

    const [xpEarned, setXpEarned] = useState<number | null>(null);
    const xpAwardedRef = useRef(false); 

    useEffect(() => {
        if (!attemptId) return;
        const fetchAttempt = async () => {
            const { data, error } = await supabase
                .from("quiz_attempts")
                .select("*")
                .eq("id", attemptId)
                .single();
            if (error) console.error(error);
            else setAttempt(data as any);
            setLoading(false);
        };
        fetchAttempt();
    }, [attemptId]);

    useEffect(() => {
        const awardXP = async () => {
            if (attempt && attempt.user_id && attemptId && !xpAwardedRef.current) {
                xpAwardedRef.current = true;
                const earned = await xpService.awardXpForAttempt(attemptId, attempt.user_id);
                if (earned > 0) setXpEarned(earned);
            }
        };
        awardXP();
    }, [attempt, attemptId]);

    const handleRipassaErrori = async () => {
        if (!attempt || processingReview) return;
        setProcessingReview(true);

        try {
            const errors = attempt.answers.filter(a => !a.isCorrect);

            if (errors.length === 0) {
                alert("Nessun errore da ripassare!");
                setProcessingReview(false);
                return;
            }

            const newAnswers = errors.map(a => ({
                ...a,
                selectedOption: null,
                isCorrect: false,
                isSkipped: false,
                isLocked: false 
            }));

            const { data: newAttempt, error } = await supabase
                .from("quiz_attempts")
                .insert({
                    quiz_id: attempt.quiz_id,
                    user_id: attempt.user_id,
                    score: 0,
                    correct: 0,
                    wrong: 0,
                    blank: 0,
                    total_questions: newAnswers.length,
                    answers: newAnswers,
                    started_at: new Date().toISOString(),
                })
                .select()
                .single();

            if (error) throw error;

            if (newAttempt) {
                navigate(`/quiz/run/${newAttempt.id}?mode=review`);
            }

        } catch (e: any) {
            console.error(e);
            alert(e.message);
            setProcessingReview(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-surface-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
        </div>
    );

    if (!attempt) return <div className="p-8 text-center text-slate-500">Risultati non trovati.</div>;

    const getOptionText = (ans: RichAnswer, optKey: string | null) => {
        if (!optKey) return "-";
        return (ans.options as any)[optKey] || optKey;
    };

    const passed = attempt.is_idoneo;

    const wrongList = attempt.answers.filter(a => !a.isCorrect && !a.isSkipped).map(a => ({
        id: a.questionId,
        text: a.text,
        userAnswer: getOptionText(a, a.selectedOption),
        correctAnswer: getOptionText(a, a.correctOption),
        isCorrect: false,
        isSkipped: false
    }));

    const correctList = attempt.answers.filter(a => a.isCorrect).map(a => ({
        id: a.questionId,
        text: a.text,
        userAnswer: getOptionText(a, a.selectedOption),
        correctAnswer: getOptionText(a, a.correctOption),
        isCorrect: true,
        isSkipped: false
    }));

    const skippedList = attempt.answers.filter(a => a.isSkipped).map(a => ({
        id: a.questionId,
        text: a.text,
        userAnswer: "-",
        correctAnswer: getOptionText(a, a.correctOption),
        isCorrect: false,
        isSkipped: true
    }));

    const hasErrors = (wrongList.length + skippedList.length) > 0;

    return (
        <div className="min-h-screen bg-surface-50 flex flex-col font-sans">

            <div className="flex-1 overflow-y-auto">
                {/* 1. Hero */}
                <ResultHero score={attempt.score} maxScore={30} passed={passed} xpEarned={xpEarned} />

                {/* 2. Stats Cards */}
                <ResultStats
                    correct={attempt.correct}
                    wrong={attempt.wrong}
                    skipped={attempt.blank}
                />

                {/* 3. Question Lists */}
                <ResultQuestionList
                    wrong={wrongList}
                    correct={correctList}
                    skipped={skippedList}
                    attemptId={attemptId || ""}
                />
            </div>

            {/* 4. Bottom Sticky Actions */}
            <div className="sticky bottom-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 p-4 lg:p-6 z-50">
                <div className="max-w-3xl mx-auto flex gap-4">
                    <button
                        onClick={() => navigate("/")}
                        className="flex-1 py-4 rounded-full font-bold text-slate-600 bg-surface-100 hover:bg-slate-200 transition-colors"
                    >
                        Torna alla Home
                    </button>

                    <button
                        onClick={handleRipassaErrori}
                        disabled={!hasErrors || processingReview}
                        className={`flex-[2] py-4 rounded-full font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 ${hasErrors
                            ? 'bg-slate-900 hover:bg-slate-800 shadow-slate-300'
                            : 'bg-slate-300 cursor-not-allowed'
                            }`}
                    >
                        {processingReview ? "Caricamento..." : hasErrors ? "Ripassa Errori" : "Tutto Corretto! 🌟"}
                    </button>
                </div>
            </div>

        </div>
    );
}