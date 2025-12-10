import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSidebar } from '@/context/SidebarContext';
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
            className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                ? 'bg-slate-800 text-emerald-400 shadow-lg shadow-emerald-900/10'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
            title={collapsed ? item.label : undefined}
            onClick={() => setMobileOpen(false)}
        >
            <span className={`text-xl flex justify-center transition-all ${collapsed ? 'w-full' : 'w-6'}`}>
                {item.icon}
            </span>

            {!collapsed && (
                <span className="whitespace-nowrap overflow-hidden text-ellipsis animate-in fade-in slide-in-from-left-2 duration-300">
                    {item.label}
                </span>
            )}

            {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            )}
        </Link>
    );
}

// Mobile Drawer Component (Inline for simplicity in this output)
function MobileDrawer() {
    const { isMobileOpen, setMobileOpen } = useSidebar();
    const { user, profile } = useAuth();
    const location = useLocation();

    if (!isMobileOpen) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
                onClick={() => setMobileOpen(false)}
            />
            <div
                className={`fixed top-0 left-0 bottom-0 w-[280px] bg-slate-900 z-50 lg:hidden shadow-2xl animate-in slide-in-from-left duration-300 flex flex-col border-r border-slate-800`}
            >
                <div className="flex items-center justify-between p-5 border-b border-slate-800">
                    <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">I</div>
                        <span className="text-white font-bold text-lg tracking-tight">IDONEO</span>
                    </Link>
                    <button onClick={() => setMobileOpen(false)} className="p-2 -mr-2 text-slate-500 hover:text-white transition-colors">
                        ✕
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
                    <div className="space-y-1">
                        {MENU_ITEMS.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${location.pathname === item.path ? 'bg-slate-800 text-emerald-400 font-bold' : 'text-slate-400 font-medium hover:text-white hover:bg-slate-800/50'}`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                    <Link to={user ? "/profile" : "/login"} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 ring-2 ring-slate-900">
                            {user ? (profile?.avatar_url ? <img src={profile.avatar_url} className="w-full h-full rounded-full object-cover"/> : '👤') : '🔑'}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white truncate max-w-[150px]">{user ? (profile?.nickname || 'Utente') : 'Accedi'}</p>
                        </div>
                    </Link>
                </div>
            </div>
        </>
    );
}

function SidebarContent({ collapsed }: { collapsed: boolean }) {
    const { toggleCollapse, setMobileOpen } = useSidebar();
    const { user, profile } = useAuth();

    return (
        <div className="flex flex-col h-full">
            <div className={`flex items-center gap-3 p-6 h-20 ${collapsed ? 'justify-center p-4' : ''} transition-all`}>
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                    <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20 shrink-0">I</div>
                    {!collapsed && <span className="text-white font-bold text-xl tracking-tight whitespace-nowrap animate-in fade-in">IDONEO</span>}
                </Link>
                {!collapsed && (
                    <button onClick={toggleCollapse} className="ml-auto p-1.5 text-slate-500 hover:text-white bg-slate-800/50 hover:bg-slate-700 rounded-lg transition-colors hidden lg:block">
                        ←
                    </button>
                )}
            </div>
            {collapsed && (
                <div className="px-4 pb-4 hidden lg:flex justify-center">
                    <button onClick={toggleCollapse} className="p-2 text-slate-500 hover:text-white bg-slate-800/50 hover:bg-slate-700 rounded-lg transition-colors">
                        →
                    </button>
                </div>
            )}
            <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                <div className="px-3 space-y-8 pb-8">
                    <div className="space-y-1">
                        {MENU_ITEMS.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
                    </div>
                    <div>
                        {!collapsed && <h3 className="px-3 text-[11px] uppercase tracking-wider font-bold text-slate-500 mb-2 animate-in fade-in">Categorie</h3>}
                        <div className="space-y-1">
                            {SECONDARY_ITEMS.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
                        </div>
                    </div>
                </div>
            </div>
            <div className={`p-4 border-t border-slate-800 bg-slate-900 ${collapsed ? 'flex justify-center' : ''}`}>
                <Link to={user ? "/profile" : "/login"} className={`flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 transition-colors group ${collapsed ? 'justify-center' : ''}`}>
                    <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-xs text-slate-300 group-hover:bg-slate-600 ring-2 ring-slate-800 group-hover:ring-slate-700 transition-all">
                        {user ? (profile?.avatar_url ? <img src={profile.avatar_url} className="w-full h-full rounded-full object-cover"/> : '👤') : '🔑'}
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white">{user ? (profile?.nickname || 'Utente') : 'Accedi'}</p>
                        </div>
                    )}
                </Link>
            </div>
        </div>
    );
}

export default function Sidebar() {
    const { isCollapsed } = useSidebar();
    return (
        <>
            <aside className={`hidden lg:flex flex-col bg-slate-900 border-r border-slate-800 h-screen sticky top-0 flex-shrink-0 transition-[width] duration-300 ease-in-out ${isCollapsed ? 'w-24' : 'w-72'}`}>
                <SidebarContent collapsed={isCollapsed} />
            </aside>
            <MobileDrawer />
        </>
    );
}