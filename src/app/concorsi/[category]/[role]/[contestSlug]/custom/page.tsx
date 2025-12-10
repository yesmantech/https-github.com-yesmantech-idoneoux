
import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { fetchSmartQuestions, QuestionSelectionMode, SubjectConfig } from "@/lib/quiz-smart-selection";

// Types
type Subject = { id: string; name: string; question_count: number };
type ScoringConfig = { correct: number; wrong: number; blank: number };

// Helper to normalize DB answers
function normalizeDBAnswer(val: string | null | undefined): string | null {
    if (!val) return null;
    return val.replace(/[.,:;()\[\]]/g, "").trim().toLowerCase();
}

function getCorrectOption(q: any): string | null {
    if (!q) return null;
    if (q.correct_option) return normalizeDBAnswer(q.correct_option);
    if (q.correct_answer) return normalizeDBAnswer(q.correct_answer);
    if (q.answer) return normalizeDBAnswer(q.answer);
    return null;
}

export default function CustomQuizWizardPage() {
    const { contestSlug } = useParams();
    const navigate = useNavigate();

    // State
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [quizId, setQuizId] = useState<string | null>(null);
    const [subjects, setSubjects] = useState<Subject[]>([]);

    // Configuration
    const [subjectSelections, setSubjectSelections] = useState<Record<string, number>>({});
    const [selectionMode, setSelectionMode] = useState<QuestionSelectionMode>('random');
    
    // Time
    const [timeHours, setTimeHours] = useState(0);
    const [timeMinutes, setTimeMinutes] = useState(30);
    const [noTimeLimit, setNoTimeLimit] = useState(false);

    // Scoring
    const [scoring, setScoring] = useState<ScoringConfig>({ correct: 1, wrong: 0, blank: 0 });

    useEffect(() => {
        const load = async () => {
            const { data: qData } = await supabase.from("quizzes").select("id").eq("slug", contestSlug).single();
            if (!qData) return;
            setQuizId(qData.id);

            const { data: sData } = await supabase.from("subjects").select("id, name").eq("quiz_id", qData.id).eq("is_archived", false);
            if (sData) {
                const enriched = await Promise.all(sData.map(async (s) => {
                    const { count } = await supabase.from("questions").select("*", { count: 'exact', head: true }).eq("subject_id", s.id).eq("is_archived", false);
                    return { ...s, question_count: count || 0 };
                }));
                enriched.sort((a, b) => a.name.localeCompare(b.name));
                setSubjects(enriched);
            }
            setLoading(false);
        };
        load();
    }, [contestSlug]);

    // Helpers
    const toggleSubject = (id: string, max: number) => {
        setSubjectSelections(prev => {
            const next = { ...prev };
            if (next[id] !== undefined) delete next[id];
            else next[id] = Math.min(20, max);
            return next;
        });
    };

    const updateSubjectCount = (id: string, val: number, max: number) => {
        const safeVal = Math.max(0, Math.min(val, max));
        setSubjectSelections(prev => ({ ...prev, [id]: safeVal }));
    };

    const toggleAllSubjects = () => {
        if (Object.keys(subjectSelections).length === subjects.length) {
            setSubjectSelections({});
        } else {
            const next: Record<string, number> = {};
            subjects.forEach(s => { next[s.id] = Math.min(20, s.question_count); });
            setSubjectSelections(next);
        }
    };

    const totalSelectedQuestions = useMemo(() => {
        return Object.values(subjectSelections).reduce((acc: number, c: number) => acc + c, 0);
    }, [subjectSelections]);

    const handleStart = async () => {
        if (!quizId) return;
        if (totalSelectedQuestions <= 0) { alert("Seleziona almeno una domanda"); return; }

        setGenerating(true);
        try {
            const configs: SubjectConfig[] = Object.entries(subjectSelections).map(([sId, count]: [string, number]) => ({
                subjectId: sId,
                count
            }));

            const selection = await fetchSmartQuestions(
                (await supabase.auth.getUser()).data.user?.id || null,
                quizId,
                configs,
                selectionMode
            );

            const { data: fullQuestions } = await supabase
                .from("questions")
                .select("*, subject:subjects(name)")
                .in("id", selection.map(s => s.questionId));

            if (!fullQuestions || fullQuestions.length === 0) throw new Error("Nessuna domanda trovata.");

            const shuffledQ = fullQuestions.sort(() => Math.random() - 0.5);

            const richAnswers = shuffledQ.map(q => ({
                questionId: q.id,
                text: q.text,
                subjectId: q.subject_id,
                subjectName: (q as any).subject?.name || "Materia",
                selectedOption: null,
                correctOption: getCorrectOption(q),
                isCorrect: false,
                isSkipped: false,
                options: { a: q.option_a, b: q.option_b, c: q.option_c, d: q.option_d }
            }));

            const durationSeconds = noTimeLimit ? 0 : (timeHours * 3600 + timeMinutes * 60);

            const { data: attempt, error } = await supabase.from("quiz_attempts").insert({
                quiz_id: quizId,
                user_id: (await supabase.auth.getUser()).data.user?.id!,
                score: 0,
                answers: richAnswers,
                total_questions: richAnswers.length,
                correct: 0, wrong: 0, blank: 0,
                started_at: new Date().toISOString(),
            }).select().single();

            if (error) throw error;

            const scoringParams = `correct=${scoring.correct}&wrong=${scoring.wrong}&blank=${scoring.blank}`;
            const timeParam = noTimeLimit ? "time=0" : `time=${Math.ceil(durationSeconds / 60)}`;

            navigate(`/quiz/run/${attempt.id}?mode=custom&${timeParam}&${scoringParams}`);

        } catch (err: any) {
            console.error(err);
            alert("Errore: " + err.message);
        } finally {
            setGenerating(false);
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center bg-surface-50"><div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div></div>;

    return (
        <div className="min-h-screen bg-surface-50 text-slate-900 pb-32">
            
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-20 px-4 h-16 flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <h1 className="font-bold text-slate-900">Configura Prova</h1>
                <div className="w-10"></div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">

                {/* Section A: Subjects */}
                <section className="space-y-4">
                    <div className="flex justify-between items-center px-1">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Materie</h2>
                        <button onClick={toggleAllSubjects} className="text-primary text-sm font-bold hover:underline">
                            {Object.keys(subjectSelections).length === subjects.length ? "Deseleziona tutte" : "Seleziona tutte"}
                        </button>
                    </div>
                    
                    <div className="bg-white rounded-[32px] shadow-soft border border-slate-100 overflow-hidden divide-y divide-slate-50">
                        {subjects.map(s => {
                            const count = subjectSelections[s.id];
                            const isSelected = count !== undefined;

                            return (
                                <div key={s.id} className="p-5 flex flex-col sm:flex-row gap-4 sm:items-center hover:bg-surface-50 transition-colors">
                                    <div 
                                        className="flex items-center gap-4 flex-1 cursor-pointer"
                                        onClick={() => toggleSubject(s.id, s.question_count)}
                                    >
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-primary border-primary' : 'border-slate-200'}`}>
                                            {isSelected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                        </div>
                                        <div>
                                            <p className={`font-bold ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>{s.name}</p>
                                            <p className="text-xs text-slate-400 font-medium">{s.question_count} disponibili</p>
                                        </div>
                                    </div>

                                    {isSelected && (
                                        <div className="flex items-center gap-3 pl-10 sm:pl-0 animate-fade-in">
                                            <input
                                                type="range"
                                                min={1} max={s.question_count}
                                                value={count}
                                                onChange={e => updateSubjectCount(s.id, parseInt(e.target.value), s.question_count)}
                                                className="w-24 h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-primary"
                                            />
                                            <div className="w-12 h-8 flex items-center justify-center bg-surface-50 rounded-lg border border-slate-100 font-bold text-slate-700 text-sm">
                                                {count}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Section B: Settings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mode */}
                    <div className="space-y-3">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Modalità</h2>
                        <div className="bg-white p-4 rounded-[24px] shadow-soft border border-slate-100">
                            <select
                                value={selectionMode}
                                onChange={(e) => setSelectionMode(e.target.value as any)}
                                className="w-full bg-transparent font-bold text-slate-700 outline-none text-lg"
                            >
                                <option value="random">Casuale</option>
                                <option value="weak">Sbagliate spesso</option>
                                <option value="unanswered">Non risposte</option>
                                <option value="unseen">Mai viste</option>
                                <option value="smart_mix">Mix Intelligente</option>
                            </select>
                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                                {selectionMode === 'random' && "Domande pescate casualmente."}
                                {selectionMode === 'weak' && "Priorità agli errori passati."}
                                {selectionMode === 'unseen' && "Domande nuove per te."}
                                {selectionMode === 'smart_mix' && "Bilanciamento ottimale."}
                            </p>
                        </div>
                    </div>

                    {/* Timer */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tempo</h2>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <span className={`text-xs font-bold ${noTimeLimit ? 'text-primary' : 'text-slate-400'}`}>No Limiti</span>
                                <input type="checkbox" checked={noTimeLimit} onChange={() => setNoTimeLimit(!noTimeLimit)} className="hidden" />
                                <div className={`w-10 h-6 rounded-full p-1 transition-colors ${noTimeLimit ? 'bg-primary' : 'bg-slate-200'}`}>
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${noTimeLimit ? 'translate-x-4' : ''}`} />
                                </div>
                            </label>
                        </div>
                        
                        <div className={`bg-white p-4 rounded-[24px] shadow-soft border border-slate-100 flex gap-4 ${noTimeLimit ? 'opacity-50 pointer-events-none' : ''}`}>
                            <div className="flex-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Ore</label>
                                <select value={timeHours} onChange={e => setTimeHours(parseInt(e.target.value))} className="w-full bg-transparent font-bold text-xl outline-none">
                                    {[0, 1, 2, 3].map(h => <option key={h} value={h}>{h}</option>)}
                                </select>
                            </div>
                            <div className="w-px bg-slate-100"></div>
                            <div className="flex-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Minuti</label>
                                <select value={timeMinutes} onChange={e => setTimeMinutes(parseInt(e.target.value))} className="w-full bg-transparent font-bold text-xl outline-none">
                                    {[0, 15, 30, 45, 60].map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section C: Scoring */}
                <section className="space-y-3">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Punteggi</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Esatta', val: scoring.correct, set: (v: number) => setScoring(s => ({...s, correct: v})), color: 'text-emerald-500' },
                            { label: 'Errata', val: scoring.wrong, set: (v: number) => setScoring(s => ({...s, wrong: v})), color: 'text-rose-500' },
                            { label: 'Vuota', val: scoring.blank, set: (v: number) => setScoring(s => ({...s, blank: v})), color: 'text-slate-500' },
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-3 rounded-2xl shadow-soft border border-slate-100 flex flex-col items-center">
                                <span className={`text-[10px] font-bold uppercase tracking-wide mb-1 ${item.color}`}>{item.label}</span>
                                <input 
                                    type="number" 
                                    step="0.1"
                                    value={item.val} 
                                    onChange={e => item.set(parseFloat(e.target.value))}
                                    className="w-full text-center font-black text-xl bg-transparent outline-none text-slate-900"
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Totals Preview */}
                <div className="bg-surface-100 p-6 rounded-[24px] flex items-center justify-between">
                    <div>
                        <p className="text-sm font-bold text-slate-500">Domande Selezionate</p>
                        <p className="text-xs text-slate-400">Pronto per iniziare?</p>
                    </div>
                    <div className="text-4xl font-black text-slate-900">{totalSelectedQuestions}</div>
                </div>

            </div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-100 z-40">
                <div className="max-w-2xl mx-auto">
                    <button
                        onClick={handleStart}
                        disabled={generating || totalSelectedQuestions === 0}
                        className="w-full py-4 bg-slate-900 text-white rounded-full font-bold text-lg shadow-lg shadow-slate-200 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:transform-none flex items-center justify-center gap-2"
                    >
                        {generating ? "Creazione in corso..." : "Avvia Simulazione"}
                        {!generating && <span className="text-xl">🚀</span>}
                    </button>
                </div>
            </div>

        </div>
    );
}
