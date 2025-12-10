import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSidebar } from '@/context/SidebarContext';
import MobileDrawer from './MobileDrawer';
import { useAuth } from '@/context/AuthContext';

const MENU_ITEMS = [
    { icon: '🏠', label: 'Home', path: '/' },
    { icon: '👤', label: 'Profilo', path: '/profile' },
    { icon: '🏆', label: 'Classifica', path: '/leaderboard' },
    { icon: '📰', label: 'Blog & News', path: '/blog' },
];

const SECONDARY_ITEMS = [
    { icon: '👮', label: 'Forze Armate', path: '/concorsi/forze-armate' },
    { icon: '🏥', label: 'Sanità', path: '/concorsi/sanita' },
    { icon: '💼', label: 'Amministrativi', path: '/concorsi/amministrativi' },
];

function NavItem({ item, collapsed }: { item: any; collapsed: boolean; key?: React.Key }) {
    const location = useLocation();
    const { setMobileOpen } = useSidebar();
    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));

    return (
        <Link
            to={item.path}
            className={`group relative flex items-center gap-3.5 px-4 py-3 rounded-full text-[15px] font-medium transition-all duration-200 ease-out ${isActive
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-200'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
            title={collapsed ? item.label : undefined}
            onClick={() => setMobileOpen(false)}
        >
            <span className={`text-xl flex justify-center transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
            </span>

            {!collapsed && (
                <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                    {item.label}
                </span>
            )}
        </Link>
    );
}

function SidebarContent({ collapsed }: { collapsed: boolean }) {
    const { toggleCollapse, setMobileOpen } = useSidebar();
    const { user, profile } = useAuth();

    return (
        <div className="flex flex-col h-full bg-white text-slate-900">
            {/* Logo Area */}
            <div className={`flex items-center gap-3 p-6 h-24 ${collapsed ? 'justify-center p-4' : ''}`}>
                <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                    <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-glow shrink-0 transition-transform hover:scale-105">
                        I
                    </div>
                    {!collapsed && (
                        <span className="text-slate-900 font-bold text-xl tracking-tight whitespace-nowrap">
                            IDONEO
                        </span>
                    )}
                </Link>
            </div>

            {/* Scrollable Nav */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin px-4 space-y-8">
                {/* Primary */}
                <div className="space-y-1.5">
                    {MENU_ITEMS.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
                </div>

                {/* Secondary */}
                <div>
                    {!collapsed && (
                        <h3 className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Categorie
                        </h3>
                    )}
                    <div className="space-y-1.5">
                        {SECONDARY_ITEMS.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
                    </div>
                </div>

                {/* Promo Box - "Bento" style */}
                {!collapsed && (
                    <div className="mx-1 p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl shadow-slate-200 mt-4 relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-white/20 transition-colors"></div>
                        
                        <div className="flex items-center gap-2 mb-2 relative z-10">
                            <span className="text-amber-400 text-lg">👑</span>
                            <p className="text-xs font-bold uppercase tracking-wide">Idoneo Pro</p>
                        </div>
                        <p className="text-sm text-slate-300 mb-4 leading-relaxed relative z-10">
                            Sblocca simulazioni illimitate e tutor IA.
                        </p>
                        <button className="w-full py-2.5 bg-white text-slate-900 text-xs font-bold rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Upgrade ora
                        </button>
                    </div>
                )}
            </div>

            {/* User Footer - Pill Style */}
            <div className="p-4 mt-auto">
                <Link to={user ? "/profile" : "/login"} className={`flex items-center gap-3 p-3 rounded-full border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all group ${collapsed ? 'justify-center aspect-square p-0' : ''}`}>
                    {user && profile?.avatar_url ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                            <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-white shadow-sm shrink-0">
                            {user ? '👤' : '🔑'}
                        </div>
                    )}

                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                                {user ? (profile?.nickname || 'Utente') : 'Accedi'}
                            </p>
                            <p className="text-xs text-slate-500 truncate font-medium">
                                {user ? 'Visualizza profilo' : 'Salva i progressi'}
                            </p>
                        </div>
                    )}
                    
                    {!collapsed && (
                         <div className="text-slate-300 group-hover:text-primary transition-colors">→</div>
                    )}
                </Link>
                
                {!collapsed && (
                    <button
                        onClick={toggleCollapse}
                        className="flex w-full items-center justify-center gap-2 mt-4 p-2 text-slate-400 hover:text-slate-600 transition-colors text-xs font-medium"
                    >
                        <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        Comprimi menu
                    </button>
                )}
                {collapsed && (
                     <button
                        onClick={toggleCollapse}
                        className="flex w-full items-center justify-center mt-2 p-2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export default function Sidebar() {
    const { isCollapsed } = useSidebar();

    return (
        <>
            {/* Desktop Sidebar Container - Logic moved to MainLayout for "floating" effect, 
                but this component renders the content */}
            <div className="h-full">
                <SidebarContent collapsed={isCollapsed} />
            </div>

            {/* Mobile Drawer (Extracted) */}
            <MobileDrawer />
        </>
    );
}