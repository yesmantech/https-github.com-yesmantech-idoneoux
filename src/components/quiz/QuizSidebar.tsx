import React from 'react';
import QuestionGrid from './QuestionGrid';

interface QuizSidebarProps {
    timerSeconds: number;
    totalQuestions: number;
    currentQuestionIndex: number;
    answers: Record<number, any>; 
    onJumpToQuestion: (index: number) => void;
    onTerminate: () => void;
    onSave?: () => void;
}

export default function QuizSidebar({
    timerSeconds,
    totalQuestions,
    currentQuestionIndex,
    answers,
    onJumpToQuestion,
    onTerminate,
    onSave
}: QuizSidebarProps) {

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const missingAnswers = totalQuestions - Object.keys(answers).filter(k => answers[Number(k)]).length;

    return (
        <aside className="w-80 bg-white border-r border-slate-100 h-full flex flex-col p-6 hidden lg:flex shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10">

            {/* Timer Block */}
            <div className="mb-8 text-center bg-surface-50 p-6 rounded-3xl border border-slate-100">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tempo Rimanente</div>
                <div className="text-4xl font-mono font-bold text-slate-900 tracking-tight">
                    {formatTime(timerSeconds)}
                </div>
            </div>

            {/* Question Grid */}
            <div className="flex-1 overflow-y-auto pr-2 mb-6 scrollbar-thin">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigazione</span>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{missingAnswers} mancanti</span>
                </div>
                <QuestionGrid
                    totalQuestions={totalQuestions}
                    currentQuestionIndex={currentQuestionIndex}
                    answers={answers}
                    onJumpToQuestion={onJumpToQuestion}
                />
            </div>

            {/* Actions */}
            <div className="space-y-3 mt-auto">
                <button
                    onClick={onSave}
                    className="w-full py-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                    Salva bozza
                </button>
                <button
                    onClick={onTerminate}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                    Termina esame
                </button>
            </div>
        </aside>
    );
}