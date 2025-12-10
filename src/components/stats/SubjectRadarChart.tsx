
import React from 'react';

interface SubjectData {
    subject: string;
    accuracy: number; // 0-100
    total: number;
}

interface SubjectRadarChartProps {
    data: SubjectData[];
}

export default function SubjectRadarChart({ data }: SubjectRadarChartProps) {
    // Simplified bar chart for visual consistency and robustness
    // Radar charts can look messy; horizontal bars often fit the clean aesthetic better
    
    if (data.length === 0) return <div className="text-slate-400 text-sm text-center py-10">Nessun dato materia disponibile.</div>;

    return (
        <div className="w-full space-y-5">
            {data.map(d => (
                <div key={d.subject}>
                    <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-slate-700 truncate max-w-[200px]">{d.subject}</span>
                        <span className="text-sm font-bold text-slate-900">{d.accuracy.toFixed(0)}%</span>
                    </div>
                    <div className="h-3 w-full bg-surface-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-1000 ease-out ${d.accuracy >= 80 ? 'bg-emerald-500' : d.accuracy >= 50 ? 'bg-primary' : 'bg-rose-500'}`}
                            style={{ width: `${d.accuracy}%` }}
                        />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1 font-medium text-right">
                        Su {d.total} domande
                    </div>
                </div>
            ))}
        </div>
    );
}
