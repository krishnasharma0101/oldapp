"use client";

import { Button } from '@/components/ui/button';
import { Lock, MessageSquare, HelpCircle, RotateCw } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function ReloginPage() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-[#E8F5F4] via-[#F4F9F6] to-[#FBFDF8] font-sans px-6 py-4">

            {/* Top Navbar Area */}
            <div className="w-full max-w-xl mx-auto flex justify-end mb-4 z-20 relative">
                <LanguageToggle />
            </div>

            {/* Top Header */}
            <div className="w-full flex justify-center mb-12">
                <h2 className="text-[#074744] text-[22px] font-extrabold tracking-tight drop-shadow-sm">Grupo Aurea</h2>
            </div>

            <div className="max-w-sm mx-auto w-full flex flex-col items-center text-center space-y-8 flex-1 justify-center pb-8 border-b border-black/5">

                {/* Main Graphic / Icon */}
                <div className="w-32 h-32 bg-white/70 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm relative mb-2">
                    <RotateCw className="w-16 h-16 text-[#074744]" strokeWidth={2.5} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/80 rounded-full p-1 mt-1">
                            <Lock className="w-6 h-6 text-[#074744] fill-current" strokeWidth={2} />
                        </div>
                    </div>
                </div>

                {/* Text Section */}
                <div className="space-y-6 px-1">
                    <h1 className="text-[30px] leading-[1.15] font-extrabold text-[#1A1A1A] tracking-tight">
                        {t('session_expired')}
                    </h1>
                    <p className="text-[17px] text-[#2D3A3A] leading-relaxed font-medium">
                        {t('protection_text')}
                    </p>
                </div>

                {/* WhatsApp Button */}
                <div className="w-full pt-4 flex flex-col items-center space-y-6">
                    <Button
                        className="w-full h-auto py-5 px-6 rounded-2xl bg-[#054545] hover:bg-[#033030] text-white flex items-center justify-start gap-4 shadow-xl transition-transform hover:scale-[1.02]"
                        onClick={() => window.open('https://wa.me/', '_blank')}
                    >
                        <MessageSquare className="w-7 h-7 fill-current shrink-0 opacity-90" />
                        <div className="flex flex-col items-center w-full pr-10">
                            <span className="text-[17px] font-semibold leading-snug">{t('reactivate_1')}</span>
                            <span className="text-[17px] font-bold leading-snug">{t('reactivate_2')}</span>
                        </div>
                    </Button>

                    <div className="text-[11px] font-extrabold tracking-widest text-[#7A8A8A] uppercase">
                        {t('secure_verification')}
                    </div>
                </div>

            </div>

            {/* Footer Area */}
            <div className="w-full max-w-sm flex justify-center mt-8 pb-4">
                <div className="flex items-center gap-2 text-[15px] text-[#4A4A4A] font-semibold">
                    <HelpCircle className="w-5 h-5 fill-[#666] text-white" />
                    {t('need_help')}
                </div>
            </div>

        </div>
    );
}
