
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message || "Errore di autenticazione");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-surface-50 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-sm bg-white border border-slate-100 p-8 rounded-[32px] shadow-2xl shadow-slate-200/50 relative z-10 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-glow mb-4">
            I
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {isLogin ? 'Bentornato' : 'Crea Account'}
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            {isLogin ? 'Accedi per continuare i tuoi quiz' : 'Inizia la tua preparazione oggi'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email</label>
            <input
              type="email"
              placeholder="nome@esempio.it"
              className="w-full px-4 py-3 bg-surface-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-surface-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold text-center">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            type="submit"
            className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-2xl transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Elaborazione...' : isLogin ? 'Accedi' : 'Registrati'}
          </button>
        </form>

        <div className="mt-8 text-center pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500 font-medium">
            {isLogin ? "Non hai un account?" : "Hai già un account?"}
            <button
              className="ml-1 text-primary hover:text-primary-hover font-bold transition-colors"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Registrati" : "Accedi"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
