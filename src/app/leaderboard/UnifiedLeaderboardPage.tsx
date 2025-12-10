
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { leaderboardService, LeaderboardEntry } from '@/lib/leaderboardService';
import { useAuth } from '@/context/AuthContext';

import LeaderboardSelector, { QuizOption } from '@/components/leaderboard/LeaderboardSelector';
import LeaderboardView from '@/components/leaderboard/LeaderboardView';

export default function UnifiedLeaderboardPage() {
    const { user } = useAuth();

    // Selection State
    const [selection, setSelection] = useState<'xp' | string>('xp');

    // Options State
    const [activeQuizzes, setActiveQuizzes] = useState<QuizOption[]>([]);
    const [otherQuizzes, setOtherQuizzes] = useState<QuizOption[]>([]);

    // Data State
    const [data, setData] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Options
    useEffect(() => {
        async function loadOptions() {
            try {
                let myQuizzes: QuizOption[] = [];
                const myIds = new Set<string>();

                if (user) {
                    const active = await leaderboardService.getUserActiveQuizzes(user.id);
                    myQuizzes = active.map((q: any) => ({
                        id: q.id,
                        title: q.title,
                        category: q.category
                    }));
                    myQuizzes.forEach(q => myIds.add(q.id));
                }
                setActiveQuizzes(myQuizzes);

                const { data: allQuizzes } = await supabase
                    .from('quizzes')
                    .select('id, title, category')
                    .order('created_at', { ascending: false })
                    .limit(20);

                if (allQuizzes) {
                    const others = allQuizzes
                        .filter(q => !myIds.has(q.id))
                        .map(q => ({
                            id: q.id,
                            title: q.title,
                            category: q.category
                        }));
                    setOtherQuizzes(others);
                }
            } catch (err) {
                console.error("Error loading options:", err);
            }
        }
        loadOptions();
    }, [user]);

    // 2. Fetch Data
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                let result: LeaderboardEntry[] = [];

                if (selection === 'xp') {
                    result = await leaderboardService.getXPLeaderboard();
                } else {
                    result = await leaderboardService.getSkillLeaderboard(selection);
                }

                if (user) {
                    result = result.map(entry => ({
                        ...entry,
                        isCurrentUser: entry.user.id === user.id
                    }));
                }

                setData(result);
            } catch (err) {
                console.error("Error fetching leaderboard data:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [selection, user]);


    // Computed Props
    const isXP = selection === 'xp';
    const theme = isXP ? 'gold' : 'emerald';

    // Premium Background Gradient
    const bgClass = isXP
        ? 'bg-gradient-to-b from-[#FFFBEB] to-surface-50' // Amber-ish tint
        : 'bg-gradient-to-b from-[#ECFDF5] to-surface-50'; // Emerald-ish tint

    return (
        <div className={`flex flex-col h-[calc(100vh-2rem)] rounded-[32px] overflow-hidden border border-slate-100 shadow-soft ${bgClass} transition-colors duration-500`}>
            
            {/* Header Area */}
            <div className="flex-none pt-8 pb-4 px-4 flex flex-col items-center justify-center relative z-10">
                <LeaderboardSelector
                    currentSelection={selection}
                    onSelect={setSelection}
                    activeQuizzes={activeQuizzes}
                    otherQuizzes={otherQuizzes}
                />

                <p className="mt-3 text-sm font-medium text-slate-400 uppercase tracking-widest animate-fade-in">
                    {isXP ? 'Classifica Settimanale' : 'Classifica Concorso'}
                </p>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-hidden relative w-full max-w-xl mx-auto">
                <div className="h-full flex flex-col">
                    <LeaderboardView
                        data={data}
                        loading={loading}
                        theme={theme}
                        metricLabel={isXP ? 'XP' : 'Punti'}
                        emptyMessage={isXP ? "Nessun giocatore in questa lega." : "Nessuno ha completato questa simulazione."}
                    />
                </div>
            </div>
        </div>
    );
}
