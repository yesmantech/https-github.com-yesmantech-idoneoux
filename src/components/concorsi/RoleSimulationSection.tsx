
import React from 'react';
import { useNavigate } from "react-router-dom";

interface RoleSimulationSectionProps {
    category: string;
    role: string;
    contestSlug: string;
}

export default function RoleSimulationSection({ category, role, contestSlug }: RoleSimulationSectionProps) {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Official Sim Card */}
                <button
                    onClick={() => navigate(`/concorsi/${category}/${role}/${contestSlug}/simulazione`)}
                    className="group relative bg-white p-8 rounded-[32px] border border-emerald-100 shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col h-full overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-100/50 transition-colors"></div>
                    
                    <div className="relative z-10 flex-1">
                        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
                            🏆
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Simulazione Ufficiale</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Replica fedelmente l'esame con i tempi e i criteri di valutazione ufficiali del bando.
                        </p>
                    </div>
                    
                    <div className="relative z-10 mt-8 flex items-center gap-2 text-emerald-600 font-bold group-hover:gap-3 transition-all">
                        Inizia ora <span className="text-xl">→</span>
                    </div>
                </button>

                {/* Custom Test Card */}
                <button
                    onClick={() => navigate(`/concorsi/${category}/${role}/${contestSlug}/custom`)}
                    className="group relative bg-white p-8 rounded-[32px] border border-blue-100 shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col h-full overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-100/50 transition-colors"></div>
                    
                    <div className="relative z-10 flex-1">
                        <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
                            🧩
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Prova Personalizzata</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Scegli le materie, il numero di domande e il tempo per un allenamento mirato.
                        </p>
                    </div>
                    
                    <div className="relative z-10 mt-8 flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                        Configura <span className="text-xl">→</span>
                    </div>
                </button>
            </div>
        </div>
    );
}
