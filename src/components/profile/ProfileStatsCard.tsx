
import React from 'react';

interface ProfileStatsCardProps {
    xp: number;
}

export default function ProfileStatsCard({ xp }: ProfileStatsCardProps) {
    // Hardcoded placeholders
    const energy = 5;
    const gems = 120;

    return (
        <div className="grid grid-cols-3 gap-3 md:grid-cols-1 md:gap-4">

            {/* XP Widget */}
            <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-col md:flex-row items-center gap-3 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-500 flex items-center justify-center text-xl font-bold shrink-0 group-hover:scale-110 transition-transform">
                    🏆
                </div>
                <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">XP Totali</p>
                    <p className="text-2xl font-black text-slate-900 leading-none">{xp}</p>
                </div>
            </div>

            {/* Energy Widget */}
            <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-col md:flex-row items-center gap-3 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center text-xl font-bold shrink-0 group-hover:scale-110 transition-transform">
                    ⚡
                </div>
                <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Energia</p>
                    <p className="text-2xl font-black text-slate-900 leading-none">{energy}/5</p>
                </div>
            </div>

            {/* Gems Widget */}
            <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-col md:flex-row items-center gap-3 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-500 flex items-center justify-center text-xl font-bold shrink-0 group-hover:scale-110 transition-transform">
                    💎
                </div>
                <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Gemme</p>
                    <p className="text-2xl font-black text-slate-900 leading-none">{gems}</p>
                </div>
            </div>

        </div>
    );
}
