"use client";

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, ClipboardList } from 'lucide-react';
import CustomVideoPlayer from '@/components/CustomVideoPlayer';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';

const QUESTIONS_EN = [
    {
        id: 1,
        options: [
            { letter: 'A', text: "Memory works like a simple storage drawer.", isCorrect: false },
            { letter: 'B', text: "Cognitive resilience is built through three primary pillars.", isCorrect: true },
            { letter: 'C', text: "Memory declines inevitably without any way to slow it.", isCorrect: false }
        ]
    },
    {
        id: 2,
        options: [
            { letter: 'A', text: "Focused Attention", isCorrect: false },
            { letter: 'B', text: "Semantic Association", isCorrect: false },
            { letter: 'C', text: "Random Rote Memorization", isCorrect: true }
        ]
    }
];

const QUESTIONS_ES = [
    {
        id: 1,
        options: [
            { letter: 'A', text: "La memoria funciona como un simple cajón de almacenamiento.", isCorrect: false },
            { letter: 'B', text: "La resiliencia cognitiva se construye a través de tres pilares principales.", isCorrect: true },
            { letter: 'C', text: "La memoria disminuye inevitablemente sin forma de ralentizarlo.", isCorrect: false }
        ]
    },
    {
        id: 2,
        options: [
            { letter: 'A', text: "Atención Enfocada", isCorrect: false },
            { letter: 'B', text: "Asociación Semántica", isCorrect: false },
            { letter: 'C', text: "Memorización Aleatoria", isCorrect: true }
        ]
    }
];

export default function SessionPage() {
    const router = useRouter();
    const params = useParams();
    const idValue = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const sessionId = parseInt(idValue || '1', 10);
    const { t, language } = useTranslation();

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [quizResult, setQuizResult] = useState<'correct' | 'incorrect' | null>(null);

    const QUESTIONS = language === 'es' ? QUESTIONS_ES : QUESTIONS_EN;
    const currentQuestion = QUESTIONS[currentQuestionIndex % QUESTIONS.length];

    const handleAnswer = (isCorrect: boolean) => {
        setQuizResult(isCorrect ? 'correct' : 'incorrect');
        setModalOpen(true);

        if (isCorrect && currentQuestionIndex === QUESTIONS.length - 1) {
            const stored = localStorage.getItem('session_progress');
            const progress = stored ? JSON.parse(stored) : {};
            progress[sessionId] = 'completed';
            localStorage.setItem('session_progress', JSON.stringify(progress));
        }
    };

    const handleModalContinue = () => {
        setModalOpen(false);
        if (quizResult === 'correct' && currentQuestionIndex < QUESTIONS.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    return (
        <div className="min-h-screen bg-[#F4F5F4] font-sans text-[#1A1A1A] pb-12">
            <header className="bg-white border-b border-[#E8EAE8] sticky top-0 z-30 shadow-sm">
                <div className="max-w-xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="font-bold text-[#074744] text-[13px] leading-tight tracking-[0.1em] uppercase">Grupo<br />Aurea</div>
                    <div className="flex items-center gap-4">
                        <LanguageToggle />
                        <Button variant="ghost" onClick={() => router.push('/dashboard')} className="bg-[#054545] hover:bg-[#033030] text-white hover:text-white rounded-[0.75rem] h-11 px-5 text-[12px] font-bold tracking-widest uppercase gap-3 shadow-md border-0 transition-transform hover:scale-105 active:scale-95 duration-200">
                            <ArrowLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">{t('back_dashboard')}</span>
                        </Button>
                    </div>
                </div>
            </header>

            <main>
                <div className="px-6 pt-10 pb-6 max-w-xl mx-auto">
                    <div className="text-[10px] md:text-[11px] font-extrabold tracking-[0.2em] text-[#78A476] uppercase mb-3 drop-shadow-sm">{t('health_series')}</div>
                    <h1 className="text-[32px] md:text-[38px] font-extrabold text-[#074744] leading-[1.15] mb-5" dangerouslySetInnerHTML={{ __html: t('session_title', { num: sessionId }) }} />
                    <div className="w-16 h-1.5 bg-[#A4F2A6] rounded-full shadow-sm" />
                </div>

                <div className="px-6 max-w-xl mx-auto mb-10">
                    <div className="rounded-[1.5rem] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.15)] border border-black/5 bg-black">
                        <CustomVideoPlayer src="https://www.w3schools.com/html/mov_bbb.mp4" />
                    </div>
                </div>

                <div className="px-6 max-w-xl mx-auto space-y-6 text-[#2D3A3A] mb-16">
                    <h2 className="text-[20px] font-bold text-[#074744] leading-snug">{t('nature_title')}</h2>
                    <div className="text-[17px] leading-[1.7] space-y-6 font-medium">
                        <p dangerouslySetInnerHTML={{ __html: t('p1') }} />
                        <p dangerouslySetInnerHTML={{ __html: t('p2') }} />
                    </div>

                    <div className="bg-white rounded-[1.25rem] p-6 pl-8 border-l-[6px] border-[#074744] shadow-md italic text-[#125740] font-medium text-[16px] leading-[1.7] mt-8 relative before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#074744]/5 before:to-transparent before:rounded-r-[1.25rem] before:pointer-events-none" dangerouslySetInnerHTML={{ __html: t('quote') }} />
                </div>

                <div className="px-6 max-w-xl mx-auto flex flex-col items-center text-center mb-8">
                    <div className="bg-[#125740] text-white p-3 rounded-xl mb-5 shadow-lg relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/10" />
                        <ClipboardList className="w-6 h-6 relative z-10" />
                    </div>
                    <h2 className="text-[24px] font-extrabold text-[#1A1A1A] mb-2">{t('check_understanding')}</h2>
                    <p className="text-[14px] text-[#666666] font-medium max-w-xs">{t('pick_accurate')}</p>
                </div>

                <div className="px-6 max-w-xl mx-auto space-y-4 mb-8">
                    {currentQuestion.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAnswer(option.isCorrect)}
                            className="w-full bg-[#E8EAE8] hover:bg-[#DEE0DE] p-5 rounded-2xl flex items-center gap-5 text-left transition-all transform hover:-translate-y-0.5 hover:shadow-md cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#074744]/20"
                        >
                            <div className="bg-white w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm text-[13px] font-extrabold text-[#074744]">
                                {option.letter}
                            </div>
                            <span className="text-[16px] font-semibold text-[#2D3A3A] leading-snug">
                                {option.text}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="px-6 max-w-xl mx-auto flex items-center justify-between text-[13px] text-[#666] font-bold mb-16 uppercase tracking-wider">
                    <span>{t('question_of', { current: currentQuestionIndex + 1, total: QUESTIONS.length })}</span>
                    <div className="flex gap-2">
                        {QUESTIONS.map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentQuestionIndex ? 'bg-[#074744] scale-110' : i < currentQuestionIndex ? 'bg-[#074744]/40' : 'bg-[#D1D4D1]'}`} />
                        ))}
                    </div>
                </div>

                <div className="px-6 max-w-xl mx-auto space-y-3 pb-8">
                    <Button className="w-full h-[3.5rem] bg-[#E8EAE8] hover:bg-[#D4D7D4] text-[#1A1A1A] text-[16px] font-bold rounded-[1rem] shadow-none border-0 transition-colors">
                        {t('save_later')}
                    </Button>
                    <Button onClick={() => router.push(`/session/${sessionId + 1}`)} className="w-full h-[3.5rem] bg-[#054545] hover:bg-[#033030] text-white text-[16px] font-bold rounded-[1rem] gap-2 shadow-lg transition-transform hover:-translate-y-1">
                        {t('continue_session')} <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                    </Button>
                </div>
            </main>

            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogContent className="w-[90vw] max-w-md p-8 md:p-10 border-0 shadow-2xl rounded-[2rem] bg-white">
                    <DialogHeader className="space-y-6 flex flex-col items-center">
                        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center shrink-0 shadow-inner ${quizResult === 'correct' ? 'bg-[#EAF3EA] text-[#125740]' : 'bg-[#FFF4E5] text-[#D97706]'}`}>
                            {quizResult === 'correct' ? <CheckCircle2 className="w-14 h-14" strokeWidth={2.5} /> : <XCircle className="w-14 h-14" strokeWidth={2.5} />}
                        </div>
                        <div className="space-y-3 w-full">
                            <DialogTitle className={`text-3xl md:text-4xl font-extrabold text-center tracking-tight ${quizResult === 'correct' ? 'text-[#125740]' : 'text-[#1A1A1A]'}`}>
                                {quizResult === 'correct' ? t('correct') : t('try_again')}
                            </DialogTitle>
                            <DialogDescription className="text-[18px] md:text-[20px] leading-relaxed text-center text-[#5C5C5C] font-medium pt-2">
                                {quizResult === 'correct' ? t('correct_desc') : t('try_again_desc')}
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <div className="mt-8">
                        <Button onClick={handleModalContinue} className="w-full h-[4rem] text-[20px] font-bold rounded-2xl bg-[#054545] hover:bg-[#033030] text-white shadow-lg transition-transform hover:scale-[1.02]">
                            {quizResult === 'correct' && currentQuestionIndex < QUESTIONS.length - 1 ? t('next_question') : t('continue')}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
