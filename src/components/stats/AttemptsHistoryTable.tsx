
import React from 'react';
import { Link } from 'react-router-dom';

interface Attempt {
    id: string;
    created_at: string;
    score: number;
    total_questions: number;
    correct: number;
}

interface AttemptsHistoryTableProps {
    attempts: Attempt[];
}

export default function AttemptsHistoryTable({ attempts }: AttemptsHistoryTableProps) {
    if (attempts.length === 0) return <div className="text-center py-12 text-slate-400 font-medium">Nessuna attività recente.</div>;

    return (
        <div className="space-y-3">
            {/* Header Row (Hidden on small screens) */}
            <div className="hidden sm:grid grid-cols-5 text-xs font-bold text-slate-400 uppercase tracking-wider px-6 pb-2">
                <div className="col-span-2">Data</div>
                <div>Voto</div>
                <div>Esito</div>
                <div className="text-right">Dettagli</div>
            </div>

            {/* Rows */}
            {attempts.map(att => {
                const accuracy = (att.correct / att.total_questions) * 100;
                const isPass = att.score >= 18; // Assuming 18/30 pass

                return (
                    <div key={att.id} className="bg-white p-4 sm:px-6 sm:py-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all grid grid-cols-1 sm:grid-cols-5 gap-4 items-center">
                        
                        {/* Date */}
                        <div className="col-span-2 flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold ${isPass ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {isPass ? '👍' : '👎'}
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">
                                    {new Date(att.created_at).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}
                                </p>
                                <p className="text-xs text-slate-400 font-medium">
                                    {new Date(att.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>

                        {/* Score */}
                        <div className="flex sm:block justify-between items-center">
                            <span className="text-xs font-bold text-slate-400 sm:hidden uppercase">Voto:</span>
                            <span className="font-mono font-bold text-slate-900 text-lg">{att.score.toFixed(1)}</span>
                        </div>

                        {/* Accuracy */}
                        <div className="flex sm:block justify-between items-center">
                            <span className="text-xs font-bold text-slate-400 sm:hidden uppercase">Accuratezza:</span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${isPass ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                {accuracy.toFixed(0)}%
                            </span>
                        </div>

                        {/* Action */}
                        <div className="text-right">
                            <Link
                                to={`/quiz/results/${att.id}`}
                                className="inline-flex items-center justify-center w-full sm:w-auto px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl transition-colors"
                            >
                                Vedi
                            </Link>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
