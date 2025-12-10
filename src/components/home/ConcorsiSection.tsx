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
            className={`group relative bg-white rounded-3xl border border-slate-100 shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col ${className || 'w-64 aspect-[3/4]'}`}
        >
            {/* Image Area */}
            <div className="h-1/2 w-full relative overflow-hidden bg-surface-100">
                {contest.home_banner_url ? (
                    <>
                        <img
                            src={contest.home_banner_url}
                            alt={contest.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </>
                ) : (
                    <div className="w-full h-full flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-200/50" />
                        <div className="relative z-10 w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center text-4xl border border-white/50 group-hover:scale-110 transition-transform duration-300">
                            🏢
                        </div>
                    </div>
                )}
                
                {/* Badge */}
                {contest.is_new && (
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-emerald-600 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm border border-emerald-100 uppercase tracking-wide">
                        Nuovo
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                        Concorso Pubblico
                    </p>
                    <h3 className="font-bold text-slate-900 text-lg leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {contest.title}
                    </h3>
                </div>

                <div className="pt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 bg-surface-100 px-3 py-1 rounded-full">
                        Dettagli
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                    </div>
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
        <div className="space-y-6">
            <div className="flex justify-between items-end px-2">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        {title}
                    </h2>
                </div>
                <Link 
                    to="/concorsi/tutti" 
                    className="group flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-hover transition-colors"
                >
                    Vedi tutti
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
            </div>

            {/* Scroll Container with padding for shadow clipping */}
            <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 py-2">
                <div className="flex flex-col sm:flex-row gap-6 sm:overflow-x-auto sm:pb-8 sm:pt-2 sm:snap-x sm:scrollbar-hide">
                    {contests.map((contest, idx) => (
                        <div key={idx} className="w-full sm:w-auto flex-shrink-0 sm:snap-start">
                            <ConcorsoCard contest={contest} />
                        </div>
                    ))}
                    {/* Spacer */}
                    <div className="hidden sm:block w-2 flex-shrink-0" />
                </div>
            </div>
        </div>
    );
}