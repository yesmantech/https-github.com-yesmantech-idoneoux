
import React from 'react';

interface ConcorsoHubHeaderProps {
    title: string;
    subtitle: string;
    description: string;
    logoUrl?: string;
}

export default function ConcorsoHubHeader({ title, subtitle, description, logoUrl }: ConcorsoHubHeaderProps) {
    return (
        <div className="relative bg-white rounded-[32px] border border-slate-100 shadow-soft overflow-hidden p-8 md:p-10 mb-8 group">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none transition-opacity group-hover:bg-primary/10"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                {/* Logo / Icon */}
                <div className="w-20 h-20 md:w-24 md:h-24 bg-surface-50 rounded-3xl border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                    {logoUrl ? (
                        <img src={logoUrl} alt={title} className="w-full h-full object-cover rounded-3xl" />
                    ) : (
                        <span className="text-4xl">🏛️</span>
                    )}
                </div>

                <div className="space-y-4 max-w-2xl">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                            {title}
                        </h1>
                        <p className="text-lg font-medium text-slate-500">
                            {subtitle}
                        </p>
                    </div>

                    <div className="text-slate-600 leading-relaxed text-balance">
                        {description}
                    </div>
                </div>
            </div>
        </div>
    );
}
