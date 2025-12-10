import React from 'react';
import { motion } from 'framer-motion';

const AnimatedIcon = ({ passed }: { passed: boolean | null }) => {
    if (passed === null) {
        return (
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-glow bg-blue-500 text-white">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        d="M5 13l4 4L19 7"
                    />
                </svg>
            </div>
        )
    }

    return (
        <div className={`w-28 h-28 rounded-full flex items-center justify-center mb-8 shadow-2xl ${passed ? 'bg-emerald-500 text-white shadow-emerald-200' : 'bg-rose-500 text-white shadow-rose-200'}`}>
            {passed ? (
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        d="M20 6L9 17l-5-5"
                    />
                </svg>
            ) : (
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        d="M18 6L6 18M6 6l12 12"
                    />
                </svg>
            )}
        </div>
    );
};

interface ResultHeroProps {
    score: number;
    maxScore: number;
    passed: boolean | null;
    xpEarned?: number | null;
}

export default function ResultHero({ score, passed, xpEarned }: ResultHeroProps) {
    const getHeroText = () => {
        if (passed === true) return "Idoneo!";
        if (passed === false) return "Non Idoneo";
        return "Completato!";
    };

    const getMessage = () => {
        if (passed === true) return "Eccellente! Hai superato la soglia prevista.";
        if (passed === false) return "Non hai raggiunto il minimo. Ripassa gli errori.";
        return "Simulazione terminata con successo.";
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white border-b border-slate-100 relative overflow-hidden">
            {/* Background Decor */}
            <div className={`absolute top-0 w-full h-2 bg-gradient-to-r ${passed ? 'from-emerald-400 to-emerald-600' : passed === false ? 'from-rose-400 to-rose-600' : 'from-blue-400 to-indigo-600'}`}></div>
            
            <AnimatedIcon passed={passed} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative z-10"
            >
                <h1 className="text-4xl font-black mb-3 tracking-tight text-slate-900">
                    {getHeroText()}
                </h1>
                <p className="text-slate-500 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                    {getMessage()}
                </p>

                <div className="flex items-center justify-center gap-4">
                    <div className="bg-surface-50 px-8 py-4 rounded-3xl border border-slate-100 shadow-soft">
                        <span className="block text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Punteggio</span>
                        <span className="text-3xl font-black text-slate-900">{score.toFixed(2)}</span>
                    </div>

                    {xpEarned !== undefined && xpEarned !== null && xpEarned > 0 && (
                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 px-8 py-4 rounded-3xl border border-amber-100 shadow-soft animate-fade-in">
                            <span className="block text-xs uppercase tracking-widest text-amber-500 font-bold mb-1">XP</span>
                            <span className="text-3xl font-black text-amber-600">+{xpEarned}</span>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}