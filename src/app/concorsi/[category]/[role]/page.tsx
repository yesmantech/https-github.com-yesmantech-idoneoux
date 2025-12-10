
import React from 'react';
import { useParams } from 'react-router-dom';
import ExamHeader from '@/components/concorsi/ExamHeader';
import RoleSimulationSection from '@/components/concorsi/RoleSimulationSection';

export default function ContestPage() {
    const { category, role, contestSlug } = useParams<{ category: string; role: string; contestSlug: string }>();

    // Mock data based on URL params - real app would fetch
    const title = contestSlug?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || "Concorso";

    return (
        <div className="max-w-5xl mx-auto pb-12 animate-fade-in">
            <ExamHeader
                title={title}
                subtitle="Preparazione completa alla prova d'esame 2024"
                deadline="30 Giugno 2025"
                breadcrumbs={[
                    { label: 'Home', path: '/' },
                    { label: category || 'Concorsi', path: `/concorsi/${category}` },
                    { label: 'Dettaglio' }
                ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-6 px-2">Modalità di Studio</h3>
                        <RoleSimulationSection
                            category={category || ''}
                            role={role || ''}
                            contestSlug={contestSlug || ''}
                        />
                    </section>

                    <section className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Informazioni</h3>
                        <div className="prose prose-slate max-w-none text-slate-500 font-medium">
                            <p>
                                Questo pacchetto include l'accesso completo alla banca dati ufficiale. 
                                Le domande vengono estratte casualmente rispettando le percentuali del bando.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    {/* Sidebar Widgets */}
                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-6">
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <span>📚</span> Materiali
                        </h4>
                        <div className="space-y-3">
                            {['Bando Ufficiale', 'Guida allo Studio', 'Piano dei posti'].map((item, i) => (
                                <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 transition-colors text-left group">
                                    <span className="text-sm font-bold text-slate-600 group-hover:text-primary transition-colors">{item}</span>
                                    <span className="text-slate-300 group-hover:text-primary">↓</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[32px] p-6 text-white shadow-xl shadow-slate-200">
                        <h4 className="font-bold mb-2">Sblocca Tutto</h4>
                        <p className="text-sm text-slate-300 mb-4">Ottieni accesso illimitato a tutte le simulazioni e spiegazioni.</p>
                        <button className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:scale-[1.02] transition-transform">
                            Passa a Pro
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
