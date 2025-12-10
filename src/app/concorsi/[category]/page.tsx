
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useConcorsoData } from '@/hooks/useConcorsoData';
import ConcorsoHubHeader from '@/components/concorsi/ConcorsoHubHeader';
import RoleAccordion from '@/components/concorsi/RoleAccordion';

export default function ConcorsoHubPage() {
  const { category } = useParams<{ category: string }>();
  const { category: categoryData, roles, loading, error } = useConcorsoData(category || '');
  const [openRoleId, setOpenRoleId] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (error || !categoryData) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center text-3xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Categoria non trovata</h1>
        <Link to="/" className="px-6 py-3 bg-slate-900 text-white rounded-full font-bold">Torna alla Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <nav className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-4">
        <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-slate-900">{categoryData.title}</span>
      </nav>

      <ConcorsoHubHeader
        title={categoryData.title}
        subtitle="Portale ufficiale di preparazione"
        description={categoryData.description}
        logoUrl={categoryData.inner_banner_url}
      />

      <section>
        <div className="flex items-center justify-between mb-6 px-2">
            <h2 className="text-xl font-bold text-slate-900">Ruoli Disponibili</h2>
            <span className="bg-surface-200 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">{roles.length}</span>
        </div>

        <div className="space-y-4">
          {roles.map(role => (
            <RoleAccordion
              key={role.id}
              role={role}
              isOpen={openRoleId === role.id}
              onToggle={() => setOpenRoleId(prev => prev === role.id ? null : role.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
