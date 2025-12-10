import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogHero() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
                <h2 className="text-slate-800 font-bold text-lg flex items-center gap-2">
                    📰 Blog & Novità
                </h2>
                <Link
                    to="/blog"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
                >
                    Vedi tutti
                </Link>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-slate-100 text-center text-slate-400 italic">
               Caricamento notizie in corso...
            </div>
        </div>
    );
}