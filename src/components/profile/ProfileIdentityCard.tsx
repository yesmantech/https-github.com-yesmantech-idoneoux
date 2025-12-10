
import React from 'react';
import { User } from '@supabase/supabase-js';

interface ProfileIdentityCardProps {
    user: User | null;
    profile: any;
    onSettingsClick: () => void;
    onShareClick?: () => void;
}

export default function ProfileIdentityCard({ user, profile, onSettingsClick, onShareClick }: ProfileIdentityCardProps) {
    const nickname = profile?.nickname || 'Utente';
    const avatarUrl = profile?.avatar_url;
    const isPro = false; // Mock

    return (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-1 relative overflow-hidden group">
            {/* Inner Content with Gradient */}
            <div className="bg-gradient-to-b from-slate-50 to-white rounded-[20px] p-6 flex flex-col items-center relative z-10">
                
                {/* Actions (Floating Glass) */}
                <div className="absolute top-4 right-4 flex gap-2 z-20">
                    <button
                        onClick={onShareClick}
                        className="p-2 rounded-full bg-white/50 hover:bg-white border border-slate-100 text-slate-400 hover:text-primary transition-all shadow-sm"
                        title="Condividi"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                    </button>
                    <button
                        onClick={onSettingsClick}
                        className="p-2 rounded-full bg-white/50 hover:bg-white border border-slate-100 text-slate-400 hover:text-primary transition-all shadow-sm"
                        title="Impostazioni"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </button>
                </div>

                {/* Avatar */}
                <div className="relative mb-5 mt-4">
                    <div className="w-28 h-28 rounded-full p-1 bg-white border border-slate-100 shadow-xl relative z-10">
                        {avatarUrl ? (
                            <img src={avatarUrl} alt={nickname} className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <div className="w-full h-full rounded-full bg-surface-100 flex items-center justify-center text-slate-300 text-5xl">
                                👤
                            </div>
                        )}
                    </div>
                    {/* Status Dot */}
                    <div className="absolute bottom-1 right-1 z-20 w-7 h-7 bg-emerald-500 rounded-full border-[3px] border-white flex items-center justify-center" title="Online">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                </div>

                {/* Identity */}
                <h2 className="text-2xl font-black text-slate-900 mb-1 tracking-tight text-center">{nickname}</h2>
                <div className="text-sm font-medium text-slate-400 mb-6 text-center">{user?.email}</div>

                {/* Plan Pill */}
                <div className={`w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-colors ${isPro
                        ? 'bg-amber-50 text-amber-700 border-amber-100'
                        : 'bg-surface-100 text-slate-500 border-slate-200'
                    }`}>
                    {isPro ? (
                        <><span>👑</span> Pro Member</>
                    ) : (
                        <><span>🌱</span> Free Account</>
                    )}
                </div>
            </div>
        </div>
    );
}
