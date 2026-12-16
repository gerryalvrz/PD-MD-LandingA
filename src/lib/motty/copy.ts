import type { MottyLocale } from "./types";

const COPY = {
  es: {
    title: "Motty · Academia",
    subtitle: "Guía de cursos de Academia para profesionales de salud mental",
    greeting:
      "Hola. Soy Motty. Te ayudo a encontrar un curso individual en Academia: catálogo, temario, compra y acceso. ¿Qué te gustaría aprender?",
    disclaimer:
      "Orientación sobre los cursos de Academia. No es terapia ni diagnóstico clínico.",
    crisis:
      "Si hay riesgo inmediato, contacta servicios de emergencia locales. MotusDAO no es atención de crisis.",
    placeholder: "Pregunta sobre los cursos…",
    thinking: "Pensando…",
    send: "Enviar",
    close: "Cerrar chat",
    fab: "Abrir Motty",
    error: "No pude responder. Intenta de nuevo.",
    rateLimit: "Demasiados mensajes. Espera un momento.",
  },
  en: {
    title: "Motty · Academy",
    subtitle: "Academy course guide for mental health professionals",
    greeting:
      "Hi. I'm Motty. I help you find an individual course on Academy: catalog, syllabus, purchase, and access. What would you like to learn?",
    disclaimer:
      "Guidance about Academy courses. Not therapy or clinical diagnosis.",
    crisis:
      "If there is immediate risk, contact local emergency services. MotusDAO is not crisis care.",
    placeholder: "Ask about the courses…",
    thinking: "Thinking…",
    send: "Send",
    close: "Close chat",
    fab: "Open Motty",
    error: "I could not reply. Try again.",
    rateLimit: "Too many messages. Wait a moment.",
  },
} as const;

export function mottyCopy(locale: MottyLocale) {
  return COPY[locale];
}

export const MOTTY_DEFAULT_LOCALE: MottyLocale = "es";
