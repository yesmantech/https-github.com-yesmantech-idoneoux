
import React from 'react';
import { Link } from 'react-router-dom';

export interface ExamHeaderProps {
    title: string;
    subtitle: string;
    breadcrumbs: { label: string; path?: string }[];
    deadline?: string;
}

export default function ExamHeader({ title, subtitle, breadcrumbs, deadline }: ExamHeaderProps) {
    return (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-8 md:p-10 mb-8 relative overflow-hidden">
            <div className="relative z-10">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-6">
                    {breadcrumbs.map((crumb, idx) => (
                        <React.Fragment key={idx}>
                            {idx > 0 && <span className="text-slate-300">/</span>}
                            {crumb.path ? (
                                <Link to={crumb.path} className="hover:text-primary transition-colors">
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span className="text-slate-900">{crumb.label}</span>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-black uppercase rounded-full tracking-wide">
                                Aperto
                            </span>
                            {deadline && (
                                <span className="text-sm font-medium text-slate-500 flex items-center gap-1">
                                    🕒 Scadenza: {deadline}
                                </span>
                            )}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight leading-tight">
                            {title}
                        </h1>
                        <p className="text-lg text-slate-500 font-medium">
                            {subtitle}
                        </p>
                    </div>

                    <div className="hidden md:block">
                        <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-slate-200">
                            📝
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
