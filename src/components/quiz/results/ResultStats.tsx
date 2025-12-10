import React from 'react';

interface ResultStatsProps {
    correct: number;
    wrong: number;
    skipped: number;
}

export default function ResultStats({ correct, wrong, skipped }: ResultStatsProps) {
    const total = correct + wrong + skipped || 1;

    const items = [
        { label: "Corrette", count: correct, color: "text-emerald-600", bg: "bg-white", icon: "✓", percentage: Math.round((correct / total) * 100) },
        { label: "Errate", count: wrong, color: "text-rose-600", bg: "bg-white", icon: "✕", percentage: Math.round((wrong / total) * 100) },
        { label: "Omesse", count: skipped, color: "text-slate-500", bg: "bg-white", icon: "–", percentage: Math.round((skipped / total) * 100) },
    ];

    return (
        <div className="grid grid-cols-3 gap-4 px-4 md:px-0 max-w-3xl mx-auto -mt-6 relative z-20">
            {items.map((item, i) => (
                <div key={i} className={`p-6 rounded-3xl shadow-soft border border-slate-100 flex flex-col items-center justify-center ${item.bg} hover:-translate-y-1 transition-transform duration-300`}>
                    <div className={`text-sm mb-2 w-8 h-8 rounded-full flex items-center justify-center font-bold ${item.color.replace('text', 'bg').replace('600', '100').replace('500', '100')} ${item.color}`}>
                        {item.icon}
                    </div>
                    <span className={`text-3xl font-black mb-1 ${item.color}`}>{item.count}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.label}</span>
                </div>
            ))}
        </div>
    );
}