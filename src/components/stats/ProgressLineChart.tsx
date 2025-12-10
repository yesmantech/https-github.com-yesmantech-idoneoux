
import React from 'react';

interface ProgressData {
    date: string;
    score: number; // 0-30
}

interface ProgressLineChartProps {
    data: ProgressData[];
}

export default function ProgressLineChart({ data }: ProgressLineChartProps) {
    if (data.length < 2) return <div className="h-48 flex items-center justify-center text-slate-400 font-medium bg-surface-50 rounded-2xl">Dati insufficienti per il grafico.</div>;

    // Dimensions
    const width = 600;
    const height = 200;
    const padding = 20;

    // Scales (Fixed to 30 as max score usually)
    const maxScore = 30; 
    const minScore = 0;

    // X Scale
    const getX = (index: number) => {
        return padding + (index / (data.length - 1)) * (width - padding * 2);
    };

    // Y Scale
    const getY = (score: number) => {
        return height - padding - ((score - minScore) / (maxScore - minScore)) * (height - padding * 2);
    };

    // Path
    const pathD = data.map((d, i) => {
        const x = getX(i);
        const y = getY(d.score);
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // Area Path
    const areaD = `${pathD} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`;

    return (
        <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
                <defs>
                    <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#007AFF" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#007AFF" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Y Axis Grid */}
                {[0, 0.33, 0.66, 1].map(t => {
                    const y = getY(minScore + (maxScore - minScore) * t);
                    return <line key={t} x1={padding} y1={y} x2={width - padding} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="4" />;
                })}

                {/* Area */}
                <path d={areaD} fill="url(#gradientArea)" />

                {/* Line */}
                <path d={pathD} fill="none" stroke="#007AFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Dots (Only last few to avoid clutter) */}
                {data.map((d, i) => (
                    <circle
                        key={i}
                        cx={getX(i)}
                        cy={getY(d.score)}
                        r="4"
                        className="fill-white stroke-primary stroke-2 hover:r-6 transition-all cursor-pointer"
                    >
                        <title>{d.date}: {d.score.toFixed(1)}</title>
                    </circle>
                ))}
            </svg>
        </div>
    );
}
