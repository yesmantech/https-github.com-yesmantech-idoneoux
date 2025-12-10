import React from "react";

export default function SearchSection() {
    return (
        <div className="w-full">
            <div className="bg-slate-900 rounded-xl p-2 flex flex-col md:flex-row items-center gap-2 md:gap-4 shadow-lg">
                <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide px-2 md:px-0">
                    {[
                        { icon: '🏛️', label: 'Tutti' },
                        { icon: '👮', label: 'Forze Armate' },
                        { icon: '🏥', label: 'Sanità' },
                        { icon: '💼', label: 'Amministrativi' },
                    ].map((item, idx) => (
                        <button
                            key={item.label}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${idx === 0
                                    ? 'bg-slate-800 text-white shadow-sm'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>

                <div className="w-full md:flex-1 flex justify-end">
                    <div className="relative w-full md:max-w-md group">
                        <input
                            type="text"
                            placeholder="Cerca concorso..."
                            className="w-full pl-4 pr-4 py-2.5 rounded-lg bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}