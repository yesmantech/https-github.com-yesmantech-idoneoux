
import React from 'react';

interface StatsKPIGridProps {
    totalTests: number;
    bestScore: number;
    avgScore: number;
    accuracy: number;
}

export default function StatsKPIGrid({ totalTests, bestScore, avgScore, accuracy }: StatsKPIGridProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {/* Total Tests */}
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-soft flex flex-col justify-between h-40 group hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Simulazioni</p>
                    <div className="w-8 h-8 rounded-full bg-surface-50 flex items-center justify-center text-lg">📝</div>
                </div>
                <div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight">{totalTests}</p>
                    <p className="text-xs text-slate-400 font-medium mt-1">completate</p>
                </div>
            </div>

            {/* Best Score */}
            <div className="bg-white p-6 rounded-[32px] border border-amber-100 shadow-soft flex flex-col justify-between h-40 relative overflow-hidden group hover:shadow-lg transition-all">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-colors"></div>
                <div className="flex items-start justify-between relative z-10">
                    <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Best Score</p>
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center text-lg">🏆</div>
                </div>
                <div className="relative z-10">
                    <p className="text-4xl font-black text-amber-600 tracking-tight">{bestScore.toFixed(1)}</p>
                    <p className="text-xs text-amber-600/60 font-medium mt-1">punti su 30</p>
                </div>
            </div>

            {/* Avg Score */}
            <div className="bg-white p-6 rounded-[32px] border border-indigo-100 shadow-soft flex flex-col justify-between h-40 group hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Media Voto</p>
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg">📊</div>
                </div>
                <div>
                    <p className="text-4xl font-black text-indigo-600 tracking-tight">{avgScore.toFixed(1)}</p>
                    <p className="text-xs text-indigo-400 font-medium mt-1">punti su 30</p>
                </div>
            </div>

            {/* Accuracy */}
            <div className="bg-white p-6 rounded-[32px] border border-emerald-100 shadow-soft flex flex-col justify-between h-40 group hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                    <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Accuratezza</p>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">🎯</div>
                </div>
                <div>
                    <p className="text-4xl font-black text-emerald-600 tracking-tight">{accuracy.toFixed(0)}%</p>
                    <p className="text-xs text-emerald-500/60 font-medium mt-1">risposte corrette</p>
                </div>
            </div>
        </div>
    );
}
