import React from 'react';

interface QuizHeaderProps {
    title: string;
    onExit: () => void;
    onSettings: () => void;
    instantCheck: boolean;
    setInstantCheck: (v: boolean) => void;
    autoNext: boolean;
    setAutoNext: (v: boolean) => void;
    timerSeconds?: number;
    totalQuestions?: number;
    currentQuestionIndex?: number;
}

export default function QuizHeader({
    title,
    onExit,
    onSettings,
    instantCheck,
    setInstantCheck,
    autoNext,
    setAutoNext,
    timerSeconds,
    totalQuestions,
    currentQuestionIndex
}: QuizHeaderProps) {
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <header className="h-20 px-6 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between sticky top-0 z-50 transition-all">
            {/* Left: Close */}
            <button
                onClick={onExit}
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 bg-transparent hover:bg-slate-100 rounded-full transition-all"
                title="Esci dalla simulazione"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Center: Title or Timer */}
            <div className="flex items-center gap-4">
                <div className="hidden sm:flex w-10 h-10 bg-primary rounded-2xl items-center justify-center text-white font-bold text-lg shadow-glow">
                    I
                </div>

                <div className="text-center sm:text-left">
                    <h1 className="hidden sm:block text-base font-bold text-slate-900 tracking-tight">
                        {title}
                    </h1>
                    
                    {/* Mobile Timer Display */}
                    {(timerSeconds !== undefined) && (
                        <div className="sm:hidden flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                {currentQuestionIndex !== undefined && totalQuestions && `${currentQuestionIndex + 1}/${totalQuestions}`}
                            </span>
                            <span className={`font-mono font-bold text-sm ${timerSeconds < 60 ? 'text-rose-500 animate-pulse' : 'text-slate-900'}`}>
                                {formatTime(timerSeconds)}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center gap-3">
                {/* Desktop Toggles */}
                <div className="hidden md:flex items-center bg-surface-100 p-1 rounded-full border border-slate-200">
                    <button
                        onClick={() => setInstantCheck(!instantCheck)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${instantCheck ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Instant Check
                    </button>
                    <button
                        onClick={() => setAutoNext(!autoNext)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${autoNext ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Auto Next
                    </button>
                </div>

                <button
                    onClick={onSettings}
                    className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 bg-transparent hover:bg-slate-100 rounded-full transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </button>
            </div>
        </header >
    );
}