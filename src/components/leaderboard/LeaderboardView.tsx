
import React from 'react';
import { LeaderboardEntry } from '@/lib/leaderboardService';

interface LeaderboardViewProps {
    data: LeaderboardEntry[];
    loading: boolean;
    theme: 'gold' | 'emerald';
    metricLabel: string;
    emptyMessage?: string;
}

export default function LeaderboardView({ data, loading, theme, metricLabel, emptyMessage }: LeaderboardViewProps) {
    const top3 = data.slice(0, 3);
    const list = data.slice(3);

    const isGold = theme === 'gold';
    const emptyIconBg = isGold ? 'bg-amber-100 text-amber-500' : 'bg-emerald-100 text-emerald-500';

    if (loading) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
                <div className="w-24 h-24 bg-slate-100 rounded-full animate-pulse"></div>
                <div className="w-48 h-6 bg-slate-100 rounded-lg animate-pulse"></div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8">
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-sm ${emptyIconBg}`}>
                    {isGold ? '🏆' : '📊'}
                </div>
                <p className="font-bold text-lg text-slate-900">Classifica Vuota</p>
                <p className="text-sm mt-2 text-slate-400">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-hidden">
            {/* Podium Section */}
            <div className="flex-none pb-6 pt-2">
                <Podium top3={top3} theme={theme} metricLabel={metricLabel} />
            </div>

            {/* List Section */}
            <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 scrollbar-thin">
                {list.map(entry => (
                    <RankingRow key={entry.rank} entry={entry} theme={theme} metricLabel={metricLabel} />
                ))}
            </div>
        </div>
    );
}

// --- Sub Components ---

const Podium = ({ top3, theme, metricLabel }: { top3: LeaderboardEntry[], theme: 'gold' | 'emerald', metricLabel: string }) => {
    // Ensure we have 3 slots even if empty for layout
    const first = top3[0];
    const second = top3[1];
    const third = top3[2];
    
    const isGold = theme === 'gold';
    
    // Theme Colors
    const colors = isGold ? {
        1: 'bg-gradient-to-b from-amber-300 to-amber-400 ring-amber-200',
        2: 'bg-slate-300 ring-slate-200',
        3: 'bg-orange-300 ring-orange-200',
        text: 'text-amber-600'
    } : {
        1: 'bg-gradient-to-b from-emerald-400 to-emerald-500 ring-emerald-200',
        2: 'bg-emerald-300/50 ring-emerald-100',
        3: 'bg-emerald-200/50 ring-emerald-50',
        text: 'text-emerald-600'
    };

    return (
        <div className="flex items-end justify-center gap-2 sm:gap-6 px-4 min-h-[220px]">
            {/* 2nd Place */}
            <div className="flex flex-col items-center w-1/3 max-w-[100px] animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {second && (
                    <>
                        <div className="relative mb-3">
                            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-lg overflow-hidden`}>
                                <img src={second.user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${second.user.nickname}`} alt={second.user.nickname} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full ring-4 ring-white">2</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-sm text-slate-800 truncate w-full">{second.user.nickname}</div>
                            <div className="text-xs font-mono font-bold text-slate-400">{Math.round(second.score)}</div>
                        </div>
                        {/* Pedestal */}
                        <div className={`w-full h-16 mt-2 rounded-t-2xl opacity-80 ${colors[2]}`}></div>
                    </>
                )}
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center w-1/3 max-w-[120px] z-10 animate-slide-up">
                {first && (
                    <>
                        <div className="relative mb-3">
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-4xl drop-shadow-md animate-bounce">👑</div>
                            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-xl overflow-hidden ring-4 ${colors[1].split(' ')[2]}`}>
                                <img src={first.user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${first.user.nickname}`} alt={first.user.nickname} className="w-full h-full object-cover" />
                            </div>
                            <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 ${isGold ? 'bg-amber-500' : 'bg-emerald-500'} text-white text-xs font-black px-3 py-0.5 rounded-full ring-4 ring-white shadow-md`}>1</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-base text-slate-900 truncate w-full">{first.user.nickname}</div>
                            <div className={`text-sm font-mono font-bold ${colors.text}`}>{Math.round(first.score)}</div>
                        </div>
                        {/* Pedestal */}
                        <div className={`w-full h-24 mt-2 rounded-t-2xl shadow-lg ${colors[1]}`}></div>
                    </>
                )}
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center w-1/3 max-w-[100px] animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {third && (
                    <>
                        <div className="relative mb-3">
                            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-lg overflow-hidden`}>
                                <img src={third.user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${third.user.nickname}`} alt={third.user.nickname} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-orange-700/80 text-white text-[10px] font-black px-2 py-0.5 rounded-full ring-4 ring-white">3</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-sm text-slate-800 truncate w-full">{third.user.nickname}</div>
                            <div className="text-xs font-mono font-bold text-slate-400">{Math.round(third.score)}</div>
                        </div>
                        {/* Pedestal */}
                        <div className={`w-full h-12 mt-2 rounded-t-2xl opacity-80 ${colors[3]}`}></div>
                    </>
                )}
            </div>
        </div>
    );
};

const RankingRow = ({ entry, theme, metricLabel }: { key?: React.Key; entry: LeaderboardEntry, theme: 'gold' | 'emerald', metricLabel: string }) => {
    const isGold = theme === 'gold';
    const activeClass = isGold
        ? 'bg-amber-50 border-amber-200'
        : 'bg-emerald-50 border-emerald-200';

    return (
        <div className={`flex items-center gap-4 p-3 rounded-2xl border transition-all ${entry.isCurrentUser
            ? `border ${activeClass} shadow-sm transform scale-[1.01]`
            : 'bg-white border-transparent hover:border-slate-100 hover:shadow-sm'
            }`}>
            <span className={`font-mono font-black text-sm w-6 text-center text-slate-300`}>
                {entry.rank}
            </span>

            <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-100">
                <img src={entry.user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.user.nickname}`} alt="Avatar" className="w-full h-full object-cover" />
            </div>

            <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate text-slate-900">
                    {entry.user.nickname} {entry.isCurrentUser && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full ml-2 text-slate-500 font-extrabold uppercase tracking-wide">Tu</span>}
                </div>
            </div>

            <div className={`font-mono font-bold ${isGold ? 'text-amber-600' : 'text-emerald-600'}`}>
                {Math.round(entry.score)} <span className="text-[10px] uppercase opacity-50 text-slate-400 font-sans font-bold">{metricLabel}</span>
            </div>
        </div>
    );
};
