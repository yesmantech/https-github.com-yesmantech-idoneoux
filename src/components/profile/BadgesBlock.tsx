
import React from 'react';

interface Badge {
    id: string;
    name: string;
    icon: string;
    unlocked: boolean;
    description: string;
    color: string;
}

export default function BadgesBlock() {
    // Mock Data
    const badges: Badge[] = [
        { id: '1', name: 'Primo Passo', icon: '🎯', unlocked: true, description: 'Hai completato il tuo primo quiz!', color: 'text-rose-500 bg-rose-50 border-rose-200' },
        { id: '2', name: 'Secchione', icon: '🤓', unlocked: true, description: 'Hai ottenuto 100% in una simulazione.', color: 'text-amber-500 bg-amber-50 border-amber-200' },
        { id: '3', name: 'Costanza', icon: '🔥', unlocked: false, description: 'Completa quiz per 7 giorni di fila.', color: 'text-slate-400 bg-slate-50 border-slate-200' },
        { id: '4', name: 'Top 10', icon: '👑', unlocked: false, description: 'Entra nella Top 10 della Gold League.', color: 'text-slate-400 bg-slate-50 border-slate-200' },
    ];

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Collezione</h3>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">2/4</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {badges.map(badge => (
                    <div
                        key={badge.id}
                        className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 p-2 border-2 transition-all group cursor-pointer ${badge.unlocked ? `${badge.color} hover:shadow-md` : 'border-slate-100 bg-slate-50 grayscale opacity-60'}`}
                        title={badge.description}
                    >
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                            {badge.icon}
                        </div>
                        <span className={`text-[10px] font-bold text-center leading-tight ${badge.unlocked ? '' : 'text-slate-400'}`}>
                            {badge.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
