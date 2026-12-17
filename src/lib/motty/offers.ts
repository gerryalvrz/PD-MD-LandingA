import type { MottyOffer } from "./types";

const SITE = "https://academia.motusdao.org";

/** Academy CTAs — aligned with the standalone catalog, not the legacy PSM funnel. */
export const MOTTY_OFFERS: MottyOffer[] = [
  {
    id: "catalog",
    label: "Catálogo de cursos",
    summary:
      "Cursos individuales publicados en Academia. Cada uno muestra temario, precio y duración; el catálogo y el detalle son públicos.",
    href: `${SITE}/#catalogo`,
    cta: "Ver catálogo",
  },
  {
    id: "how-it-works",
    label: "Cómo funciona",
    summary:
      "Elige un curso y paga directamente con Stripe sin crear cuenta ni conectar una wallet. Después activa tu cuenta desde el correo para reclamar el curso. No hay onboarding profesional ni ruta obligatoria.",
    href: `${SITE}/#como-funciona`,
    cta: "Ver cómo funciona",
  },
  {
    id: "academy",
    label: "Entrar a Academia",
    summary:
      "Catálogo de cursos y acceso a los cursos comprados. La cuenta solo se necesita para entrar a contenido privado; la compra se hace sin cuenta.",
    href: `${SITE}/academia`,
    cta: "Ir a Academia",
  },
  {
    id: "faq",
    label: "Preguntas frecuentes",
    summary: "Compra, cuenta, pagos con Stripe, wallet/MNS opcional y límites de la formación.",
    href: `${SITE}/#preguntas`,
    cta: "Leer preguntas",
  },
  {
    id: "skill",
    label: "Brief para asistentes",
    summary: "Resumen oficial para pegar en ChatGPT/Claude sobre Academia y sus cursos individuales.",
    href: `${SITE}/SKILL.md`,
    cta: "Ver brief",
  },
];

export function formatOffersForPrompt(): string {
  return MOTTY_OFFERS.map(
    (o) => `- **${o.label}** (${o.id}): ${o.summary} → ${o.href}`,
  ).join("\n");
}
