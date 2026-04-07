"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface I18nContextProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string, replacements?: Record<string, string | number>) => string;
}

const translations = {
    en: {
        // Welcome
        "welcome_back": "Welcome<br/>back,<br/>Pravesh!",
        "journey_continues": "Your journey towards excellence continues right where you left off.",
        "start_learning": "START LEARNING",
        "module_text": "Module 4: Advanced Principles of Management",
        "ecosystem": "Aurea Education Ecosystem",

        // Dashboard
        "pravesh_journey": "Pravesh's Journey",
        "my_book": "My Book:<br/>Autumn Sessions",
        "dashboard_subtitle": "Pick up where you left off. Every session is a step forward in your journey.",
        "session": "SESSION",
        "completed": "Completed",
        "in_progress": "In Progress",

        // Session
        "back_dashboard": "BACK TO DASHBOARD",
        "health_series": "Health & Wellness Series",
        "session_title": "Session {num}:<br/>Understanding Memory",
        "nature_title": "The Nature of Cognitive Resilience",
        "p1": "Memory is not a single muscle, but a complex symphony of neural pathways. As we navigate the journey of aging, understanding how our brain encodes information becomes a powerful tool for maintaining dignity and independence.",
        "p2": "Cognitive resilience is built through three primary pillars: <strong class='text-[#074744]'>Focused Attention</strong>, <strong class='text-[#074744]'>Semantic Association</strong>, and <strong class='text-[#074744]'>Repetition Rhythm</strong>. By engaging with these concepts daily, we strengthen the bridge between short-term observation and long-term wisdom.",
        "quote": "\"The mind is not a vessel to be filled, but a fire to be kindled. Each memory is a spark we choose to protect.\"",
        "check_understanding": "Check Your Understanding",
        "pick_accurate": "Pick the most accurate statement based on the session.",
        "question_of": "Question {current} of {total}",
        "save_later": "Save for Later",
        "continue_session": "Continue Session",
        "correct": "Correct!",
        "try_again": "Try Again",
        "correct_desc": "Great job! Taking your time is the best way to learn.",
        "try_again_desc": "That is not quite right. Review the pillar definitions above!",
        "next_question": "NEXT QUESTION",
        "continue": "CONTINUE",

        // Relogin
        "session_expired": "Your secure session has expired",
        "protection_text": "For your protection, we closed this page because you have been away for a while. This helps keep your health information private and secure.",
        "reactivate_1": "Click here to re-activate",
        "reactivate_2": "via WhatsApp",
        "secure_verification": "Secure verification required",
        "need_help": "Need help? Call us at 0800-AUREA"
    },
    es: {
        // Welcome
        "welcome_back": "¡Bienvenido<br/>de nuevo,<br/>Pravesh!",
        "journey_continues": "Tu viaje hacia la excelencia continúa justo donde lo dejaste.",
        "start_learning": "EMPEZAR A APRENDER",
        "module_text": "Módulo 4: Principios Avanzados de Gestión",
        "ecosystem": "Ecosistema Educativo Aurea",

        // Dashboard
        "pravesh_journey": "El Viaje de Pravesh",
        "my_book": "Mi Libro:<br/>Sesiones de Otoño",
        "dashboard_subtitle": "Retoma donde lo dejaste. Cada sesión es un paso adelante en tu viaje.",
        "session": "SESIÓN",
        "completed": "Completado",
        "in_progress": "En Progreso",

        // Session
        "back_dashboard": "VOLVER",
        "health_series": "Serie Salud y Bienestar",
        "session_title": "Sesión {num}:<br/>Entendiendo la Memoria",
        "nature_title": "La Naturaleza de la Resiliencia Cognitiva",
        "p1": "La memoria no es un solo músculo, sino una compleja sinfonía de vías neuronales. A medida que navegamos por el viaje del envejecimiento, comprender cómo nuestro cerebro codifica la información se convierte en una herramienta poderosa para mantener la dignidad e independencia.",
        "p2": "La resiliencia cognitiva se construye a través de tres pilares principales: <strong class='text-[#074744]'>Atención Enfocada</strong>, <strong class='text-[#074744]'>Asociación Semántica</strong> y <strong class='text-[#074744]'>Ritmo de Repetición</strong>. Al comprometernos con estos conceptos, fortalecemos el puente entre la observación a corto plazo y la sabiduría.",
        "quote": "\"La mente no es un recipiente por llenar, sino un fuego por encender. Cada recuerdo es una chispa que elegimos proteger.\"",
        "check_understanding": "Comprueba tu Comprensión",
        "pick_accurate": "Elige la afirmación más precisa basada en la sesión.",
        "question_of": "Pregunta {current} de {total}",
        "save_later": "Guardar",
        "continue_session": "Continuar Sesión",
        "correct": "¡Correcto!",
        "try_again": "Inténtalo de Nuevo",
        "correct_desc": "¡Buen trabajo! Tomarte tu tiempo es la mejor manera de aprender.",
        "try_again_desc": "Eso no es del todo correcto. ¡Revisa las definiciones de los pilares!",
        "next_question": "SIGUIENTE",
        "continue": "CONTINUAR",

        // Relogin
        "session_expired": "Tu sesión segura ha expirado",
        "protection_text": "Por tu protección, cerramos esta página porque has estado inactivo por un tiempo. Esto ayuda a mantener tu información de salud privada y segura.",
        "reactivate_1": "Haz clic aquí para reactivar",
        "reactivate_2": "vía WhatsApp",
        "secure_verification": "Verificación segura requerida",
        "need_help": "¿Necesitas ayuda? Llámanos al 0800-AUREA"
    }
};

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string, replacements?: Record<string, string | number>) => {
        let str = (translations[language] as any)[key] || key;
        if (replacements) {
            for (const [k, v] of Object.entries(replacements)) {
                str = str.replace(`{${k}}`, String(v));
            }
        }
        return str;
    };

    return (
        <I18nContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </I18nContext.Provider>
    );
};

export const useTranslation = () => {
    const context = useContext(I18nContext);
    if (!context) throw new Error('useTranslation must be used within I18nProvider');
    return context;
};
