
import React, { useState, useRef, useEffect } from 'react';

export interface QuizOption {
    id: string;
    title: string;
    slug?: string;
    category?: string;
}

interface LeaderboardSelectorProps {
    currentSelection: 'xp' | string;
    onSelect: (value: 'xp' | string) => void;
    activeQuizzes: QuizOption[];
    otherQuizzes: QuizOption[];
}

export default function LeaderboardSelector({
    currentSelection,
    onSelect,
    activeQuizzes,
    otherQuizzes
}: LeaderboardSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (val: 'xp' | string) => {
        onSelect(val);
        setIsOpen(false);
    };

    let currentLabel = "Gold League";
    let isXP = currentSelection === 'xp';
    
    if (!isXP) {
        const q = [...activeQuizzes, ...otherQuizzes].find(x => x.id === currentSelection);
        if (q) currentLabel = q.title;
    }

    return (
        <div className="relative inline-block" ref={containerRef}>
            {/* Trigger Pill */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-soft hover:shadow-lg border border-slate-100 transition-all active:scale-[0.98]"
            >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${isXP ? 'bg-amber-100 text-amber-500' : 'bg-emerald-100 text-emerald-500'}`}>
                    {isXP ? '🏆' : '📊'}
                </div>

                <span className="text-lg font-bold text-slate-900 tracking-tight max-w-[200px] truncate">
                    {currentLabel}
                </span>

                <svg
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-fade-in origin-top">
                    <div className="max-h-[60vh] overflow-y-auto scrollbar-thin p-2">

                        {/* 1. Global XP */}
                        <div className="mb-2">
                            <button
                                onClick={() => handleSelect('xp')}
                                className={`w-full text-left px-4 py-3 rounded-2xl flex items-center gap-3 transition-colors ${currentSelection === 'xp'
                                    ? 'bg-amber-50 text-amber-900'
                                    : 'hover:bg-slate-50 text-slate-700'
                                    }`}
                            >
                                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">🏆</div>
                                <div>
                                    <div className="font-bold text-sm">Gold League</div>
                                    <div className="text-xs text-slate-400 font-medium">Globale</div>
                                </div>
                                {currentSelection === 'xp' && <CheckIcon />}
                            </button>
                        </div>

                        {/* 2. My Concorsi */}
                        {activeQuizzes.length > 0 && (
                            <div className="mb-2">
                                <div className="px-4 py-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">I Tuoi Concorsi</div>
                                {activeQuizzes.map(q => (
                                    <OptionRow
                                        key={q.id}
                                        quiz={q}
                                        isSelected={currentSelection === q.id}
                                        onClick={() => handleSelect(q.id)}
                                    />
                                ))}
                            </div>
                        )}

                        {/* 3. Other Concorsi */}
                        <div>
                            <div className="px-4 py-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">Altri</div>
                            {otherQuizzes.map(q => (
                                <OptionRow
                                    key={q.id}
                                    quiz={q}
                                    isSelected={currentSelection === q.id}
                                    onClick={() => handleSelect(q.id)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function OptionRow({ quiz, isSelected, onClick }: { key?: React.Key; quiz: QuizOption, isSelected: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-4 py-3 rounded-2xl flex items-center gap-3 transition-colors mb-1 ${isSelected
                ? 'bg-emerald-50 text-emerald-900'
                : 'hover:bg-slate-50 text-slate-700'
                }`}
        >
            <div className="w-10 h-10 rounded-xl bg-surface-100 flex items-center justify-center text-sm font-bold text-slate-500 shrink-0">
                {quiz.title.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate">{quiz.title}</div>
            </div>
            {isSelected && <CheckIcon color="text-emerald-600" />}
        </button>
    );
}

function CheckIcon({ color = "text-amber-600" }: { color?: string }) {
    return (
        <svg className={`w-5 h-5 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    )
}
