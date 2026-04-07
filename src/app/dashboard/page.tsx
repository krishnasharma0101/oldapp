"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';

const THEMES_EN = [
    "Understanding Memory",
    "Connecting with Family",
    "Staying Safe Online",
    "Exploring the World from Home",
];

const THEMES_ES = [
    "Comprendiendo la Memoria",
    "Conectando con la Familia",
    "Manteniéndose Seguro en Línea",
    "Explorando el Mundo desde Casa",
];

export default function DashboardPage() {
    const router = useRouter();
    const { t, language } = useTranslation();
    const [sessionProgress, setSessionProgress] = useState<Record<number, string>>({});

    const THEMES = language === 'es' ? THEMES_ES : THEMES_EN;

    useEffect(() => {
        const stored = localStorage.getItem('session_progress');
        if (stored) {
            setSessionProgress(JSON.parse(stored));
        }
    }, []);

    const getStatus = (num: number) => {
        return sessionProgress[num] === 'completed' ? 'completed' : 'in_progress';
    };

    return (
        <div className="min-h-screen bg-[#F4F5F4] font-sans text-[#1A1A1A] pb-16">
            {/* Header */}
            <header className="bg-white border-b border-[#E8EAE8] sticky top-0 z-30 shadow-sm">
                <div className="max-w-xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="font-bold text-[#074744] text-[13px] leading-tight tracking-[0.1em] uppercase">Grupo<br />Aurea</div>
                    <div className="flex items-center gap-4">
                        <LanguageToggle />
                        <div className="bg-[#E8EAE8] text-[#074744] rounded-[0.75rem] px-5 py-2.5 text-[11px] font-bold tracking-widest uppercase shadow-sm">
                            {t('pravesh_journey')}
                        </div>
                    </div>
                </div>
            </header>

            <main>
                {/* Title Area */}
                <div className="px-6 pt-10 pb-6 max-w-xl mx-auto">
                    <div className="text-[10px] md:text-[11px] font-extrabold tracking-[0.2em] text-[#78A476] uppercase mb-3 drop-shadow-sm">{t('ecosystem')}</div>
                    <h1 className="text-[34px] md:text-[38px] font-extrabold text-[#074744] leading-[1.15] mb-5" dangerouslySetInnerHTML={{ __html: t('my_book') }} />
                    <div className="w-16 h-1.5 bg-[#A4F2A6] rounded-full shadow-sm mb-5" />
                    <p className="text-[16px] text-[#5C5C5C] font-medium leading-relaxed pr-8">
                        {t('dashboard_subtitle')}
                    </p>
                </div>

                {/* Sessions List */}
                <div className="px-6 max-w-xl mx-auto space-y-4">
                    {Array.from({ length: 40 }).map((_, i) => {
                        const num = i + 1;
                        const statusKey = getStatus(num);
                        const isCompleted = statusKey === 'completed';
                        const topicBase = THEMES[i % THEMES.length];
                        const partNum = Math.floor(i / THEMES.length) + 1;
                        const partString = language === 'es' ? ` - Parte ${partNum}` : ` - Part ${partNum}`;
                        const topic = topicBase + (i >= THEMES.length ? partString : "");

                        return (
                            <button
                                key={num}
                                onClick={() => router.push(`/session/${num}`)}
                                className={`w-full p-5 rounded-[1.25rem] flex items-center gap-5 text-left transition-all transform hover:-translate-y-0.5 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#074744]/20 group ${isCompleted
                                        ? 'bg-white border-l-[5px] border-[#074744] shadow-md'
                                        : 'bg-[#E8EAE8] hover:bg-[#DEE0DE] border-l-[5px] border-transparent shadow-sm'
                                    }`}
                            >
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-colors ${isCompleted ? 'bg-[#EAF3EA] text-[#125740]' : 'bg-white text-[#074744]'
                                    }`}>
                                    {isCompleted ? <CheckCircle2 className="w-6 h-6" strokeWidth={2.5} /> : <span className="text-[15px] font-extrabold">{num}</span>}
                                </div>

                                <div className="flex-1 py-1">
                                    <div className="text-[11px] font-extrabold tracking-[0.15em] text-[#78A476] uppercase mb-1 drop-shadow-sm">
                                        {t('session')} {num}
                                    </div>
                                    <h2 className={`text-[17px] font-bold leading-snug pr-2 ${isCompleted ? 'text-[#074744]' : 'text-[#1A1A1A]'}`}>
                                        {topic}
                                    </h2>
                                </div>

                                <div className={`shrink-0 transition-colors ${isCompleted ? 'text-[#074744]' : 'text-[#888888] group-hover:text-[#074744]'}`}>
                                    <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                                </div>
                            </button>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
