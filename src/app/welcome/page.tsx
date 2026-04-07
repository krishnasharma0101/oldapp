"use client";

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';

function WelcomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      const expiry = new Date();
      expiry.setMonth(expiry.getMonth() + 24);
      localStorage.setItem('auth_token', JSON.stringify({ token, expiry: expiry.toISOString() }));
    }
  }, [searchParams]);

  const handleStart = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between items-center bg-[#F8F9F7] font-sans px-4 pt-4">

      {/* Top Navbar Area */}
      <div className="w-full max-w-xl mx-auto flex justify-end mb-6 z-20 relative">
        <LanguageToggle />
      </div>

      {/* Top Section */}
      <div className="w-full max-w-md mx-auto flex flex-col items-center flex-1">

        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-[#074744] text-3xl font-bold tracking-tight">Grupo Aurea</h2>
          <div className="w-12 h-[3px] bg-[#074744] mt-2 rounded-full" />
        </div>

        {/* Heading Area */}
        <div className="text-center space-y-6 px-4 z-10 relative">
          <h1 className="text-5xl md:text-[4rem] font-extrabold text-[#1a1a1a] leading-[1.05] tracking-tight" dangerouslySetInnerHTML={{ __html: t('welcome_back') }} />
          <p className="text-[1.25rem] leading-relaxed text-[#4A4A4A] max-w-sm mx-auto">
            {t('journey_continues')}
          </p>
        </div>

        {/* Book Graphic */}
        <div className="relative w-full flex justify-center my-10">
          <div className="absolute inset-0 bg-[#074744]/10 blur-[50px] rounded-full transform scale-110" />
          <div className="relative w-64 h-[22rem] bg-[#1a1a1a] rounded-[1.5rem] shadow-2xl p-6 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="w-full h-full bg-[#1C3A3B] rounded-md shadow-inner border border-white/5 flex flex-col items-center py-8 px-4 justify-between relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-3 border-r border-[#0A1A1B] bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute left-3 top-0 bottom-0 w-[1px] bg-white/10" />
              <div className="text-[#CBA55D] font-serif tracking-[0.2em] text-[13px] font-bold z-10 pt-2">AUREA</div>
              <div className="w-28 h-28 rounded-full border-[1px] border-[#CBA55D]/40 flex items-center justify-center p-2 z-10 relative">
                <div className="w-full h-full border border-dashed border-[#CBA55D]/30 rounded-full animate-spin-slow absolute inset-0 m-auto" style={{ animationDuration: '30s' }} />
                <div className="w-16 h-16 border-[2px] border-[#CBA55D]/80 rounded-full flex items-center justify-center p-1 relative z-10 bg-[#1C3A3B]">
                  <div className="w-full h-full bg-gradient-to-br from-[#CBA55D]/30 to-transparent rounded-full flex items-center justify-center border border-[#CBA55D]/50">
                    <div className="w-3 h-3 bg-[#CBA55D] rounded-full shadow-[0_0_10px_rgba(203,165,93,0.8)]" />
                  </div>
                </div>
                <div className="absolute top-0 w-1.5 h-3 bg-[#CBA55D]/60 rounded-sm" />
                <div className="absolute bottom-0 w-1.5 h-3 bg-[#CBA55D]/60 rounded-sm" />
                <div className="absolute left-0 h-1.5 w-3 bg-[#CBA55D]/60 rounded-sm" />
                <div className="absolute right-0 h-1.5 w-3 bg-[#CBA55D]/60 rounded-sm" />
              </div>
              <div className="text-[#CBA55D] font-serif text-[9px] text-center tracking-[0.2em] leading-relaxed opacity-90 z-10 pb-2">
                SAFE SEPEWOORK<br />
                <span className="opacity-50 text-[6px] tracking-widest mt-1 block">LOART NON TO GONE GIEBRIC VMIORE</span>
              </div>
            </div>

          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full space-y-6 mt-2 z-10 pb-10">
          <Button
            onClick={handleStart}
            className="w-[90%] max-w-[22rem] mx-auto flex h-[4rem] rounded-full bg-[#054545] hover:bg-[#033030] text-white text-[18px] font-bold shadow-[0_10px_25px_rgba(5,69,69,0.3)] transition-all hover:-translate-y-1 items-center justify-center gap-3"
          >
            {t('start_learning')}
            <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
          </Button>

          <div className="text-center px-4">
            <p className="text-[14px] font-bold tracking-[0.05em] text-[#555555] uppercase leading-snug w-[80%] mx-auto">
              {t('module_text')}
            </p>
          </div>
        </div>

      </div>

      {/* Footer Ecosystem Tag */}
      <div className="pb-8 pt-4 flex items-center justify-center gap-2 text-[12px] font-bold tracking-widest text-[#AAAAAA] uppercase w-full">
        <BadgeCheck className="w-[18px] h-[18px]" />
        {t('ecosystem')}
      </div>

    </div>
  );
}

export default function WelcomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#F8F9F7]">Loading...</div>}>
      <WelcomeContent />
    </Suspense>
  );
}
