import React from 'react';

interface QuestionGridProps {
    totalQuestions: number;
    currentQuestionIndex: number;
    answers: Record<number, any>;
    onJumpToQuestion: (index: number) => void;
}

export default function QuestionGrid({
    totalQuestions,
    currentQuestionIndex,
    answers,
    onJumpToQuestion
}: QuestionGridProps) {
    return (
        <div className="grid grid-cols-5 gap-2.5">
            {Array.from({ length: totalQuestions }).map((_, idx) => {
                const isCurrent = idx === currentQuestionIndex;
                const isAnswered = !!answers[idx];

                let btnClass = "bg-white border border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600 hover:shadow-sm"; // Default
                if (isAnswered) btnClass = "bg-slate-100 border-slate-200 text-slate-900 font-bold";
                if (isCurrent) btnClass = "bg-primary border-primary text-white font-bold shadow-glow scale-105 z-10";

                return (
                    <button
                        key={idx}
                        onClick={() => onJumpToQuestion(idx)}
                        className={`aspect-square rounded-xl flex items-center justify-center text-sm transition-all duration-200 ${btnClass}`}
                    >
                        {idx + 1}
                    </button>
                );
            })}
        </div>
    );
}