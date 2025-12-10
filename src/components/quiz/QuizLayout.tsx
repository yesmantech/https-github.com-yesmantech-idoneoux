import React, { ReactNode } from 'react';

interface QuizLayoutProps {
    header: ReactNode;
    sidebar: ReactNode;
    children: ReactNode; // Main Content
}

export default function QuizLayout({ header, sidebar, children }: QuizLayoutProps) {
    return (
        <div className="h-screen bg-surface-50 flex flex-col overflow-hidden font-sans text-slate-900">
            {header}
            <div className="flex flex-1 overflow-hidden relative">
                {sidebar}
                <main className="flex-1 overflow-y-auto scrollbar-thin relative w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}