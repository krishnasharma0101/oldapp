"use client";

import { useTranslation } from '@/lib/i18n';

export function LanguageToggle() {
    const { language, setLanguage } = useTranslation();

    return (
        <div className="flex items-center bg-white border border-[#E8EAE8] rounded-full p-1 shadow-sm opacity-90 hover:opacity-100 transition-opacity">
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors ${language === 'en' ? 'bg-[#074744] text-white' : 'text-[#5C5C5C] hover:bg-gray-100'}`}
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors ${language === 'es' ? 'bg-[#074744] text-white' : 'text-[#5C5C5C] hover:bg-gray-100'}`}
            >
                ES
            </button>
        </div>
    );
}
