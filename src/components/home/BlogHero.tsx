import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogHero() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center px-2">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <span className="text-2xl">📰</span> News & Aggiornamenti
                </h2>
                <Link
                    to="/blog"
                    className="text-sm font-bold text-primary hover:text-primary-hover transition-colors"
                >
                    Vedi blog
                </Link>
            </div>
            
            {/* Main Featured Card */}
            <div className="bg-white rounded-3xl p-1 border border-slate-100 shadow-soft hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-[20px] p-8 md:p-12 text-white relative overflow-hidden group cursor-pointer">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/30 transition-colors duration-500 pointer-events-none"></div>
                    
                    <div className="relative z-10 max-w-2xl">
                        <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                            In evidenza
                        </span>
                        <h3 className="text-2xl md:text-4xl font-bold mb-4 leading-tight">
                            Come prepararsi al concorso Guardia di Finanza 2025
                        </h3>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed line-clamp-2 md:line-clamp-none">
                            Scopri le strategie migliori, i manuali consigliati e come organizzare il tuo piano di studio per massimizzare le probabilità di successo.
                        </p>
                        
                        <div className="flex items-center gap-4">
                            <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold hover:scale-105 active:scale-95 transition-all">
                                Leggi articolo
                            </button>
                            <span className="text-slate-400 text-sm font-medium">5 min lettura</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}