import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type TabType = 'wrong' | 'correct' | 'skipped';

interface QuestionItem {
    id: string;
    text: string;
    userAnswer: string | null;
    correctAnswer: string | null;
    isCorrect: boolean;
    isSkipped: boolean;
}

interface ResultQuestionListProps {
    wrong: QuestionItem[];
    correct: QuestionItem[];
    skipped: QuestionItem[];
    attemptId: string;
}

export default function ResultQuestionList({ wrong, correct, skipped, attemptId }: ResultQuestionListProps) {
    const [activeTab, setActiveTab] = useState<TabType>('wrong');
    const navigate = useNavigate();

    const tabs = [
        { id: 'wrong', label: `Errate (${wrong.length})`, activeColor: 'bg-rose-500 text-white' },
        { id: 'correct', label: `Corrette (${correct.length})`, activeColor: 'bg-emerald-500 text-white' },
        { id: 'skipped', label: `Omesse (${skipped.length})`, activeColor: 'bg-slate-800 text-white' },
    ] as const;

    const currentList = activeTab === 'wrong' ? wrong : activeTab === 'correct' ? correct : skipped;

    return (
        <div className="max-w-3xl mx-auto px-4 mt-12 mb-32">
            {/* Pill Tabs */}
            <div className="flex p-1.5 bg-surface-200/50 rounded-full mb-8 w-fit mx-auto">
                {tabs.map(tab => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as TabType)}
                            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${isActive ? tab.activeColor + ' shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* List */}
            <div className="space-y-4">
                {currentList.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
                        <p className="text-slate-400 font-medium">Nessuna domanda in questa categoria.</p>
                    </div>
                )}

                {currentList.map((q, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex gap-5 hover:shadow-md transition-all cursor-pointer group hover:scale-[1.01]"
                        onClick={() => navigate(`/quiz/explanations/${attemptId}/${q.id}`)}
                    >
                        {/* Status Bubble */}
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-1 shadow-sm font-bold text-lg ${q.isCorrect ? 'bg-emerald-100 text-emerald-600' :
                            q.isSkipped ? 'bg-slate-100 text-slate-400' : 'bg-rose-100 text-rose-600'
                            }`}>
                            {q.isCorrect ? '✓' : q.isSkipped ? '–' : '✕'}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0 py-1">
                            <p className="text-slate-900 font-bold text-lg leading-snug mb-3">{q.text}</p>

                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
                                {q.isSkipped ? (
                                    <span className="text-slate-400 italic">Non hai risposto</span>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wide">Tu:</span>
                                        <span className={`font-bold ${q.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                                            {q.userAnswer}
                                        </span>
                                    </div>
                                )}
                                
                                {!q.isCorrect && (
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wide">Corretta:</span>
                                        <span className="text-emerald-600 font-bold">
                                            {q.correctAnswer}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Arrow */}
                        <div className="text-slate-300 group-hover:text-primary transition-colors self-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}