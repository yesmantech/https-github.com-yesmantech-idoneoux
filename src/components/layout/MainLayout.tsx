import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useSidebar } from '@/context/SidebarContext';
import AdminSidebar from '../admin/AdminSidebar';

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    const { isCollapsed, setMobileOpen } = useSidebar();
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    // Bottom Nav Items
    const NAV_ITEMS = [
        { icon: '🏠', label: 'Home', path: '/' },
        { icon: '🏆', label: 'Classifica', path: '/leaderboard' },
        { icon: '👤', label: 'Profilo', path: '/profile' },
    ];

    return (
        <div className="flex h-screen bg-surface-50 font-sans text-slate-900 overflow-hidden">
            {/* Sidebar (Desktop) & Drawer (Mobile) */}
            <div className="hidden lg:block h-full py-3 pl-3">
                <div className="h-full bg-white rounded-3xl border border-slate-100 shadow-soft overflow-hidden">
                    {isAdmin ? <AdminSidebar /> : <Sidebar />}
                </div>
            </div>
            
            {/* Mobile Sidebar Logic remains similar but hidden on desktop */}
            <div className="lg:hidden">
                 {isAdmin ? <AdminSidebar /> : <Sidebar />}
            </div>

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 ease-out">

                {/* Mobile Header (Hamburger) - Clean Minimal */}
                <header className="lg:hidden h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-30">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-glow">I</div>
                        <span className="font-bold text-slate-900 tracking-tight text-lg">IDONEO</span>
                    </Link>
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="p-2 -mr-2 text-slate-500 hover:text-primary hover:bg-primary-light rounded-full transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </header>

                <main className="flex-1 overflow-y-auto scrollbar-thin p-4 lg:p-6 pb-24 lg:pb-8">
                    <div className="max-w-[1400px] mx-auto animate-fade-in">
                        {children}
                    </div>
                </main>

                {/* Mobile Bottom Navigation - Floating Pill Style */}
                {!isAdmin && (
                    <div className="lg:hidden fixed bottom-6 left-4 right-4 z-40">
                        <nav className="bg-white/90 backdrop-blur-lg border border-white/50 px-6 py-3 rounded-full shadow-2xl shadow-slate-200/50 flex justify-between items-center">
                            {NAV_ITEMS.map(item => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 ${isActive ? 'text-primary transform -translate-y-1' : 'text-slate-400 hover:text-slate-600'}`}
                                    >
                                        <span className={`text-2xl transition-transform ${isActive ? 'scale-110' : ''}`}>{item.icon}</span>
                                        {/* Label hidden on mobile bottom nav for cleaner look, arguably better UX for familiar icons */}
                                    </Link>
                                )
                            })}
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-slate-600"
                            >
                                <span className="text-2xl">☰</span>
                            </button>
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
}