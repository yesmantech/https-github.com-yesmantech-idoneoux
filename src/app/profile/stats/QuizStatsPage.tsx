
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";

// Components
import StatsKPIGrid from "@/components/stats/StatsKPIGrid";
import SubjectRadarChart from "@/components/stats/SubjectRadarChart";
import AttemptsHistoryTable from "@/components/stats/AttemptsHistoryTable";
import ProgressLineChart from "@/components/stats/ProgressLineChart";

export default function QuizStatsPage() {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [attempts, setAttempts] = useState<any[]>([]);

    // Metrics
    const [stats, setStats] = useState({
        totalTests: 0,
        avgScore: 0,
        avgAccuracy: 0,
        bestScore: 0
    });

    const [subjectData, setSubjectData] = useState<any[]>([]);
    const [trendData, setTrendData] = useState<any[]>([]);
    const [quizTitle, setQuizTitle] = useState("Statistiche Corso");

    useEffect(() => {
        if (quizId) loadStats();
    }, [quizId]);

    const loadStats = async () => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            navigate('/login');
            return;
        }

        // Fetch Quiz Title
        const { data: quizData } = await supabase.from('quizzes').select('title').eq('id', quizId).single();
        if (quizData) setQuizTitle(quizData.title);

        // Fetch Attempts
        const { data, error } = await supabase
            .from("quiz_attempts")
            .select(`*, quiz:quizzes(title)`)
            .eq("user_id", user.id)
            .eq("quiz_id", quizId)
            .order("created_at", { ascending: false });

        if (error) {
            console.error(error);
        } else if (data) {
            processData(data);
        }
        setLoading(false);
    };

    const processData = (data: any[]) => {
        setAttempts(data);

        const totalTests = data.length;
        const totalScore = data.reduce((acc, curr) => acc + (curr.score || 0), 0);
        const maxScore = data.reduce((max, curr) => Math.max(max, curr.score || 0), 0);

        let validAccuracyCount = 0;
        const totalAccuracy = data.reduce((acc, curr) => {
            if (!curr.total_questions) return acc;
            validAccuracyCount++;
            return acc + ((curr.correct || 0) / curr.total_questions);
        }, 0);

        setStats({
            totalTests,
            avgScore: totalTests ? totalScore / totalTests : 0,
            avgAccuracy: validAccuracyCount ? (totalAccuracy / validAccuracyCount) * 100 : 0,
            bestScore: maxScore
        });

        // Trend Data
        const trend = [...data].reverse().map(d => ({
            date: new Date(d.created_at).toLocaleDateString(),
            score: d.score || 0
        }));
        setTrendData(trend);

        // Subject Analysis
        const subjMap: Record<string, { correct: number, total: number }> = {};
        data.forEach(att => {
            if (Array.isArray(att.answers)) {
                att.answers.forEach((ans: any) => {
                    const name = ans.subjectName || "Generale";
                    if (!subjMap[name]) subjMap[name] = { correct: 0, total: 0 };
                    subjMap[name].total++;
                    if (ans.isCorrect) subjMap[name].correct++;
                });
            }
        });

        const subjPerf = Object.entries(subjMap).map(([name, s]) => ({
            subject: name,
            accuracy: (s.correct / s.total) * 100,
            total: s.total
        })).sort((a, b) => b.accuracy - a.accuracy);

        setSubjectData(subjPerf);
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <button onClick={() => navigate("/profile")} className="text-sm font-bold text-slate-400 hover:text-slate-600 mb-2 transition-colors">
                        ← Torna al profilo
                    </button>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">{quizTitle}</h1>
                </div>
                
                <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-bold text-slate-600">Analisi in tempo reale</span>
                </div>
            </div>

            {/* KPIs */}
            <StatsKPIGrid
                totalTests={stats.totalTests}
                bestScore={stats.bestScore}
                avgScore={stats.avgScore}
                accuracy={stats.avgAccuracy}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left: Charts */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft">
                        <h3 className="text-lg font-bold text-slate-900 mb-6">Performance per Materia</h3>
                        <SubjectRadarChart data={subjectData} />
                    </div>
                </div>

                {/* Right: Trend & History */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft">
                        <h3 className="text-lg font-bold text-slate-900 mb-6">Andamento Voto</h3>
                        <ProgressLineChart data={trendData} />
                    </div>

                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Cronologia Tentativi</h3>
                            <span className="text-xs font-bold bg-surface-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wide">Recenti</span>
                        </div>
                        <AttemptsHistoryTable attempts={attempts} />
                    </div>
                </div>
            </div>
        </div>
    );
}
