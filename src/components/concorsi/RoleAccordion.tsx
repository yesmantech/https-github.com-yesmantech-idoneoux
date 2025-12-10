
import React from 'react';
import { Link } from 'react-router-dom';
import { RoleWithContests } from '@/hooks/useConcorsoData';

interface RoleAccordionProps {
    role: RoleWithContests;
    isOpen: boolean;
    onToggle: () => void;
}

export default function RoleAccordion({ role, isOpen, onToggle }: RoleAccordionProps) {
    return (
        <div className={`bg-white rounded-[24px] border transition-all duration-300 overflow-hidden ${isOpen ? 'border-primary/20 shadow-lg ring-1 ring-primary/10' : 'border-slate-100 shadow-soft hover:border-slate-200'}`}>
            {/* Header */}
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between p-6 text-left"
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-colors ${isOpen ? 'bg-primary text-white shadow-glow' : 'bg-surface-50 text-slate-400'}`}>
                        👮
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">{role.title}</h3>
                        <p className="text-sm font-medium text-slate-500">
                            {role.contests.length} {role.contests.length === 1 ? 'edizione' : 'edizioni'}
                        </p>
                    </div>
                </div>

                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-surface-100 text-primary rotate-180' : 'text-slate-300'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                </div>
            </button>

            {/* Content */}
            <div
                className={`transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="p-2 pb-2">
                    <div className="bg-surface-50 rounded-[20px] p-2 space-y-1">
                        {role.contests.length > 0 ? (
                            role.contests.map((contest) => (
                                <Link
                                    key={contest.id}
                                    to={`/concorsi/${contest.categorySlug}/${contest.roleSlug}/${contest.slug}`}
                                    className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-md transition-all group"
                                >
                                    <div className="font-bold text-slate-700 group-hover:text-primary transition-colors">
                                        {contest.title}
                                    </div>
                                    <div className="text-slate-300 group-hover:text-primary transition-colors">
                                        →
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="p-6 text-center text-slate-400 font-medium italic">
                                Nessuna edizione disponibile.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
