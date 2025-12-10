import React from "react";

export default function SearchSection() {
    return (
        <div className="w-full mb-8">
            {/* Hero Search Container */}
            <div className="bg-white rounded-4xl p-2 shadow-soft border border-slate-100 flex flex-col md:flex-row items-center gap-2 transition-shadow hover:shadow-lg">
                
                {/* Search Input - Big & Clean */}
                <div className="relative w-full md:flex-1 group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <svg className="w-6 h-6 text-slate-400 group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Cerca il tuo concorso..."
                        className="w-full pl-14 pr-4 py-4 rounded-3xl bg-transparent text-lg text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
                    />
                </div>

                {/* Vertical Divider (Desktop) */}
                <div className="hidden md:block w-px h-10 bg-slate-100 mx-2"></div>

                {/* Filter Chips - Horizontal Scroll */}
                <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 px-2 scrollbar-hide">
                    <div className="flex items-center gap-2">
                        {[
                            { icon: '🏛️', label: 'Tutti' },
                            { icon: '👮', label: 'Forze Armate' },
                            { icon: '🏥', label: 'Sanità' },
                            { icon: '💼', label: 'Amministrativi' },
                        ].map((item, idx) => (
                            <button
                                key={item.label}
                                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${idx === 0
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                                        : 'bg-surface-50 text-slate-500 border-transparent hover:bg-slate-100 hover:text-slate-900'
                                    }`}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}