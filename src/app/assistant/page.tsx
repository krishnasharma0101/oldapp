"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Send, Mic, Image as ImageIcon, X, Loader2, StopCircle } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

type MediaObj = { type: 'image' | 'audio', data: string };

type Message = {
    role: 'user' | 'assistant';
    content: string;
    media?: MediaObj[];
};

export default function AssistantPage() {
    const router = useRouter();
    const { t, language, setLanguage } = useTranslation();

    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "I'm sorry, I couldn't connect to my brain (Ollama). Please ensure the backend server and Ollama gemma4:e4b model are running!"
        }
    ]);
    const [input, setInput] = useState('');
    const [mediaObj, setMediaObj] = useState<MediaObj[]>([]);
    const [isRecording, setIsRecording] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<BlobPart[]>([]);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = () => {
                const base64Data = (reader.result as string).split(',')[1];
                setMediaObj(prev => [...prev, { type: 'image', data: base64Data }]);
            };
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            if ((window as any).recognitionInstance) {
                (window as any).recognitionInstance.stop();
            }
            // Let the onend handler safely toggle the recording state to ensure final cleanup
            return;
        }

        try {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) {
                alert("Your browser does not support Voice Transcription natively. Please try Google Chrome or Safari.");
                return;
            }

            const recognition = new SpeechRecognition();
            recognition.continuous = true;

            // Critical fix: Using interimResults ensures text renders live and is never dropped if stopped mid-sentence
            recognition.interimResults = true;
            recognition.lang = language === 'es' ? 'es-ES' : 'en-US';

            // Pin the current text so live dictation appends beautifully without wiping previous inputs
            (window as any).baselineText = input ? input + (input.endsWith(' ') ? '' : ' ') : '';

            recognition.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript + ' ';
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                if (finalTranscript) {
                    (window as any).baselineText += finalTranscript;
                }

                setInput((window as any).baselineText + interimTranscript);
            };

            recognition.onerror = (event: any) => {
                console.error("Speech Recognition Error:", event.error);
                if (event.error === 'not-allowed') {
                    alert("Microphone access is completely denied by your browser. Please allow microphone access site permissions.");
                }
                setIsRecording(false);
            };

            recognition.onend = () => {
                setIsRecording(false);
            };

            recognition.start();
            (window as any).recognitionInstance = recognition;
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing mic:", err);
            setIsRecording(false);
        }
    };

    const removeMedia = (index: number) => {
        setMediaObj(prev => prev.filter((_, i) => i !== index));
    };

    const handleSend = async () => {
        if (!input.trim() && mediaObj.length === 0) return;

        if (isRecording && (window as any).recognitionInstance) {
            (window as any).recognitionInstance.stop();
            setIsRecording(false);
        }

        const currentMedia = [...mediaObj];

        const newMessage: Message = {
            role: 'user',
            content: input,
            media: currentMedia.length > 0 ? currentMedia : undefined
        };

        setMessages(prev => [...prev, newMessage]);
        setInput('');
        setMediaObj([]);
        setIsLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: newMessage.content,
                    media: currentMedia.length > 0 ? currentMedia : undefined
                })
            });

            if (!res.ok) {
                const errText = await res.json();
                throw new Error(errText.error || "API Route failed");
            }

            const data = await res.json();
            setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        } catch (error: any) {
            console.error(error);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Error details: ${error.message}`
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F4F5F4] font-sans text-[#1A1A1A] flex flex-col items-center">

            {/* Top Navbar */}
            <header className="w-full bg-white border-b border-[#E8EAE8] sticky top-0 z-30 shadow-sm shrink-0">
                <div className="w-full max-w-6xl mx-auto px-6 h-[5.5rem] flex items-center justify-between">
                    <div className="font-extrabold text-[#074744] text-[15px] leading-[1.1] tracking-widest uppercase">
                        Grupo<br />Aurea
                    </div>
                    <div className="flex items-center gap-4 md:gap-6">

                        {/* Custom Language Toggle to emulate the screenshot pill */}
                        <div className="flex items-center border border-[#E8EAE8] rounded-full p-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)] bg-white h-11">
                            <button
                                onClick={() => setLanguage('en')}
                                className={`px-5 h-full text-[13px] font-bold rounded-full transition-colors ${language === 'en' ? 'bg-[#18534C] text-white' : 'text-[#888] hover:bg-gray-100'}`}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLanguage('es')}
                                className={`px-5 h-full text-[13px] font-bold rounded-full transition-colors ${language === 'es' ? 'bg-[#18534C] text-white' : 'text-[#888] hover:bg-gray-100'}`}
                            >
                                ES
                            </button>
                        </div>

                        <Button onClick={() => router.push('/dashboard')} className="bg-[#054545] hover:bg-[#033030] text-white rounded-[1rem] h-11 px-6 text-[13px] font-bold tracking-widest uppercase gap-2 shadow-sm transition-transform hover:scale-105">
                            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} /> {language === 'es' ? 'VOLVER' : 'BACK'}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Chat Area */}
            <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 py-10 overflow-y-auto flex flex-col space-y-8">

                {messages.map((msg, i) => (
                    <div key={i} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>

                        {msg.role === 'user' ? (
                            <div className="bg-[#054545] rounded-[2rem] p-4 shadow-md max-w-[85%] md:max-w-[50%] flex flex-col">
                                {msg.media && msg.media.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {msg.media.map((m, idx) => (
                                            <div key={idx} className="w-28 h-28 md:w-32 md:h-32 bg-[#4B6B66] rounded-[1.25rem] flex items-center justify-center overflow-hidden relative shadow-inner">
                                                <div className="text-[10px] font-black absolute z-10 bg-[#1A1A1A] text-white px-3 py-1 rounded-md bottom-2 right-2 uppercase tracking-widest">FILE</div>
                                                {m.type === 'image' && <img src={`data:image/jpeg;base64,${m.data}`} className="object-cover w-full h-full mix-blend-overlay opacity-60" onError={(e) => e.currentTarget.style.display = 'none'} />}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {msg.content && <div className="text-[16px] text-white leading-[1.6] mt-3 px-2 pb-1 font-medium whitespace-pre-wrap">{msg.content}</div>}
                            </div>
                        ) : (
                            <div className="bg-white text-[#1A1A1A] rounded-[2rem] p-6 border border-[#E8EAE8] shadow-[0_4px_25px_rgba(0,0,0,0.03)] max-w-[85%] md:max-w-[65%]">
                                <div className="text-[16px] md:text-[17px] leading-[1.6] font-medium whitespace-pre-wrap">{msg.content}</div>
                            </div>
                        )}

                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white text-[#1A1A1A] rounded-[2rem] p-5 border border-[#E8EAE8] shadow-sm flex items-center gap-3">
                            <Loader2 className="w-5 h-5 animate-spin text-[#074744]" />
                            <span className="text-[16px] font-medium text-[#666]">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </main>

            {/* Floating Input Area (Matches the provided screenshot) */}
            <div className="w-full max-w-5xl mx-auto px-4 md:px-6 pb-10 pt-2 shrink-0 bg-transparent flex flex-wrap items-end gap-3 justify-center">

                {/* Staged Media Preview Overlays */}
                {mediaObj.length > 0 && (
                    <div className="flex w-full mb-2 gap-3 overflow-x-auto px-2">
                        {mediaObj.map((m, idx) => (
                            <div key={idx} className="relative w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 border border-[#E8EAE8] shadow-sm">
                                {m.type === 'image' ? <ImageIcon className="w-6 h-6 text-[#074744]" /> : <Mic className="w-6 h-6 text-[#074744]" />}
                                <button onClick={() => removeMedia(idx)} className="absolute -top-2 -right-2 bg-[#E14343] text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                                    <X className="w-4 h-4" strokeWidth={3} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex items-end gap-3 md:gap-4 w-full">
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

                    <Button variant="ghost" onClick={() => fileInputRef.current?.click()} className="h-[4.5rem] w-[4.5rem] rounded-full bg-[#E8EAE8] hover:bg-[#DEE0DE] text-[#074744] shrink-0 p-0 flex items-center justify-center shadow-sm transition-colors border border-black/5">
                        <ImageIcon className="w-7 h-7" />
                    </Button>

                    <Button variant="ghost" onClick={toggleRecording} className={`h-[4.5rem] w-[4.5rem] rounded-full shrink-0 p-0 flex items-center justify-center shadow-sm transition-colors border border-black/5 ${isRecording ? 'bg-[#E14343] text-white animate-pulse' : 'bg-[#E8EAE8] hover:bg-[#DEE0DE] text-[#074744]'}`}>
                        {isRecording ? <StopCircle className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
                    </Button>

                    <div className="flex-1 min-w-0 bg-white rounded-[2.5rem] border border-[#E8EAE8] shadow-[0_4px_25px_rgba(0,0,0,0.03)] px-6 py-4 flex items-center h-[4.5rem]">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={language === 'es' ? "Escribe un mensaje o sube un archivo..." : "Type a message or upload..."}
                            className="w-full bg-transparent border-0 text-[17px] text-[#1A1A1A] resize-none outline-none leading-tight font-medium"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                        />
                    </div>

                    <Button onClick={handleSend} disabled={isLoading || (!input.trim() && mediaObj.length === 0)} className="h-[4.5rem] w-[4.5rem] rounded-full bg-[#78A49C] hover:bg-[#668F87] text-white shrink-0 p-0 flex items-center justify-center shadow-md disabled:opacity-50 transition-transform active:scale-95 border-0">
                        <Send className="w-7 h-7 ml-1" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
