import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useSidebar } from '@/context/SidebarContext';

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    const { setMobileOpen } = useSidebar();
    const location = useLocation();
    
    // Bottom Nav Items
    const NAV_ITEMS = [
        { icon: '🏠', label: 'Home', path: '/' },
        { icon: '🏆', label: 'Classifica', path: '/leaderboard' },
        { icon: '👤', label: 'Profilo', path: '/profile' },
    ];

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0 transition-[margin] duration-300 ease-in-out">
                {/* Mobile Header */}
                <header className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-30">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">I</div>
                        <span className="font-bold text-slate-800 tracking-tight">IDONEO</span>
                    </Link>
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="p-2 -mr-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                        ☰
                    </button>
                </header>

                <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8 animate-in fade-in duration-500">
                    {children}
                </main>

                {/* Mobile Bottom Navigation */}
                <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2 pb-6 z-40 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                    {NAV_ITEMS.map(item => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${isActive ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <span className={`text-2xl transition-transform ${isActive ? 'scale-110' : ''}`}>{item.icon}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wide">{item.label}</span>
                            </Link>
                        )
                    })}
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-slate-600"
                    >
                        <span className="text-2xl">☰</span>
                        <span className="text-[10px] font-bold uppercase tracking-wide">Menu</span>
                    </button>
                </nav>
            </div>
        </div>
    );
}