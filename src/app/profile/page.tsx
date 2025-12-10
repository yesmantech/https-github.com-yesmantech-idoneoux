
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';

// Components
import ProfileIdentityCard from '@/components/profile/ProfileIdentityCard';
import ProfileStatsCard from '@/components/profile/ProfileStatsCard';
import DashboardList from '@/components/profile/DashboardList';
import BadgesBlock from '@/components/profile/BadgesBlock';

import { xpService } from '@/lib/xpService';

export default function ProfilePage() {
    const { user, profile, loading } = useAuth();
    const navigate = useNavigate();

    // XP State
    const [xp, setXP] = useState(0);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }

        async function fetchXP() {
            if (!user) return;
            const stats = await xpService.getUserXp(user.id);
            setXP(stats.totalXp);
        }
        fetchXP();
    }, [user, loading, navigate]);

    // Loading State
    if (loading || !profile) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary mb-4"></div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            {/* Header Area */}
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Il tuo Profilo</h1>
                <p className="text-slate-500 font-medium">Gestisci i tuoi progressi e le tue attività.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

                {/* LEFT COLUMN (Identity & Stats) */}
                <div className="lg:col-span-4 space-y-6">
                    {/* 1. Identity Card */}
                    <ProfileIdentityCard
                        user={user}
                        profile={profile}
                        onSettingsClick={() => navigate('/profile/settings')}
                        onShareClick={() => alert("Condivisione in arrivo!")}
                    />

                    {/* 2. Stats Widgets */}
                    <ProfileStatsCard xp={xp} />

                    {/* 4. Badges (Desktop) */}
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-1 hidden lg:block">
                        <BadgesBlock />
                    </div>
                </div>

                {/* RIGHT COLUMN (Dashboard & Activity) */}
                <div className="lg:col-span-8 space-y-8">

                    {/* 3. Dashboard (Concorsi List) */}
                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-8">
                        <DashboardList userId={user?.id || ''} />
                    </div>

                    {/* Mobile Badges */}
                    <div className="lg:hidden bg-white rounded-[32px] border border-slate-100 shadow-soft p-1">
                        <BadgesBlock />
                    </div>

                    {/* Recent Activity Placeholder */}
                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-6">Attività Recente</h3>
                        <div className="flex flex-col items-center justify-center py-12 bg-surface-50 rounded-2xl border border-dashed border-slate-200 text-slate-400">
                            <span className="text-4xl mb-3">📉</span>
                            <span className="font-medium">Nessuna attività recente</span>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
