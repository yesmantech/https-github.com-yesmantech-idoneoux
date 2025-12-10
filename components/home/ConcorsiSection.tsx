import React from "react";
import { Link } from "react-router-dom";
import { Category } from "@/lib/data";

interface ConcorsoCardProps {
    contest: Category;
    className?: string;
}

export function ConcorsoCard({ contest, className }: ConcorsoCardProps) {
    return (
        <Link
            to={`/concorsi/${contest.slug}`}
            className={`group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex ${className || 'w-48 sm:w-56 aspect-[3/4] flex-col'}`}
        >
            {contest.home_banner_url ? (
                <div className="h-1/2 w-full relative overflow-hidden">
                    <img
                        src={contest.home_banner_url}
                        alt={contest.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {contest.is_new && (
                        <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                            NUOVO
                        </div>
                    )}
                </div>
            ) : (
                <div className="h-1/2 w-full bg-slate-100 relative overflow-hidden p-4 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-200" />
                    <div className="relative z-10 w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-2xl border border-slate-50">
                        🏢
                    </div>
                    {contest.is_new && (
                        <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                            NUOVO
                        </div>
                    )}
                </div>
            )}

            <div className="flex-1 p-4 flex flex-col items-start justify-between bg-white relative">
                <div className="space-y-1 w-full">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider text-left">
                        Concorso
                    </p>
                    <h3 className="font-bold text-slate-800 text-sm leading-snug line-clamp-2 text-left group-hover:text-emerald-600 transition-colors">
                        {contest.title}
                    </h3>
                </div>
                <div className="w-full pt-3 mt-2 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded inline-block">
                        Dettagli &rarr;
                    </span>
                </div>
            </div>
        </Link>
    );
}

interface ConcorsiSectionProps {
    title: string;
    contests: Category[];
}

export default function ConcorsiSection({ title, contests }: ConcorsiSectionProps) {
    if (!contests || contests.length === 0) return null;

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-end px-1">
                <div className="space-y-1">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        {title}
                    </h2>
                    <div className="h-1 w-12 bg-emerald-500 rounded-full" />
                </div>
                <Link to="/concorsi/tutti" className="text-sm font-medium text-slate-500 hover:text-slate-900 ml-2">
                    Vedi tutti
                </Link>
            </div>

            <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="flex flex-col sm:flex-row gap-4 sm:overflow-x-auto sm:pb-6 sm:pt-2 sm:snap-x sm:scrollbar-hide">
                    {contests.map((contest, idx) => (
                        <div key={idx} className="w-full sm:w-auto flex-shrink-0 sm:snap-start">
                            <ConcorsoCard contest={contest} className="w-full sm:w-56 aspect-[3/1] sm:aspect-[3/4] flex-row sm:flex-col" />
                        </div>
                    ))}
                    <div className="hidden sm:block w-4 flex-shrink-0" />
                </div>
            </div>
        </div>
    );
}