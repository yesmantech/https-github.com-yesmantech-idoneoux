
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function ProfileSettingsPage() {
    const { user, profile, loading, refreshProfile } = useAuth();
    const navigate = useNavigate();

    const [nickname, setNickname] = useState('');
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }
        if (profile) {
            setNickname(profile.nickname || '');
            setAvatarUrl(profile.avatar_url);
        }
    }, [user, profile, loading, navigate]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];

        try {
            setSaving(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${user?.id}-${Date.now()}.${fileExt}`;
            
            const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, file);
            if (uploadError) throw uploadError;

            const { data } = supabase.storage.from('avatars').getPublicUrl(fileName);
            setAvatarUrl(data.publicUrl);
            setMsg({ type: 'success', text: 'Immagine caricata. Salva per confermare.' });
        } catch (error: any) {
            console.error('Upload Error:', error);
            setMsg({ type: 'error', text: 'Errore durante il caricamento.' });
        } finally {
            setSaving(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMsg(null);

        try {
            const { error } = await supabase
                .from('profiles')
                .upsert({
                    id: user?.id,
                    email: user?.email,
                    nickname: nickname,
                    avatar_url: avatarUrl,
                    updated_at: new Date().toISOString()
                });

            if (error) throw error;
            await refreshProfile();
            setMsg({ type: 'success', text: 'Profilo aggiornato con successo!' });
        } catch (err: any) {
            setMsg({ type: 'error', text: `Errore: ${err.message}` });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-12 text-center text-slate-400">Caricamento...</div>;

    return (
        <div className="max-w-xl mx-auto pb-20 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8 pt-4 px-4">
                <button onClick={() => navigate('/profile')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Impostazioni</h1>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-8 mx-4">
                
                {/* Avatar Uploader */}
                <div className="flex flex-col items-center mb-10">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-surface-50 relative">
                            {avatarUrl ? (
                                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl">👤</div>
                            )}
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-bold uppercase tracking-widest">Cambia</span>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 bg-white text-slate-900 p-2 rounded-full shadow-md border border-slate-100">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                        </div>
                    </div>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>

                {msg && (
                    <div className={`mb-6 p-4 rounded-2xl text-sm font-bold text-center ${msg.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {msg.text}
                    </div>
                )}

                <form onSubmit={handleSave} className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Nickname</label>
                        <input
                            type="text"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            className="w-full px-5 py-4 bg-surface-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-lg"
                            placeholder="Il tuo nome"
                            required
                            minLength={3}
                            maxLength={20}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Email</label>
                        <input
                            type="text"
                            value={user?.email || ''}
                            disabled
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 font-medium cursor-not-allowed"
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-2xl transition-all shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:transform-none flex items-center justify-center gap-2"
                        >
                            {saving ? 'Salvataggio...' : 'Salva Modifiche'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Danger Zone */}
            <div className="mx-4 mt-8 p-6 rounded-[24px] border border-rose-100 bg-rose-50/50">
                <h3 className="font-bold text-rose-900 mb-2">Zona Pericolo</h3>
                <p className="text-sm text-rose-700/80 mb-4">L'eliminazione dell'account è irreversibile.</p>
                <button
                    onClick={() => alert("Funzionalità in arrivo.")}
                    className="px-6 py-3 bg-white border border-rose-200 text-rose-600 font-bold rounded-xl hover:bg-rose-50 transition-colors text-sm"
                >
                    Elimina Account
                </button>
            </div>
        </div>
    );
}
