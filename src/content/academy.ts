/**
 * Commercial copy for the standalone Academia landing.
 * Prices, courses, and availability always come from the Hub's public catalog.
 */

export const ACADEMY_META = {
  title: "MotusDAO Academia — Cursos de práctica clínica digital",
  description:
    "Cursos individuales para psicólogos. Revisa el catálogo y el temario sin registro, paga con Stripe y aprende a tu ritmo. La cuenta solo se necesita para comprar y entrar al contenido.",
  orgName: "MotusDAO Academia",
  orgEmail: "contact@motusdao.org",
  footerBrand: "MotusDAO Academia · Formación para psicólogos",
  footerLegal: "© 2026 MotusDAO · Todos los derechos reservados",
  audience: "MotusDAO Academia · Solo psicólogos",
  headline: "Cursos de práctica clínica digital para psicólogos.",
  lede:
    "Elige un curso individual, revisa su temario y compra solo lo que necesitas. Academia reúne formación aplicada para ordenar tu práctica digital, sin recorridos obligatorios.",
  metaLine: "Catálogo público · Cursos individuales · Pago seguro con Stripe",
  credentialLine: "Formación continua para profesionales de salud mental.",
} as const

export const ACADEMY_NAV = [
  { label: "Catálogo", href: "/#catalogo" },
  { label: "Mis cursos", href: "/academia#mis-cursos" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Preguntas", href: "/#preguntas" },
] as const

export const ACADEMY_HERO_ACTIONS = {
  primary: { label: "Ver cursos", href: "#catalogo" },
  secondary: { label: "Entrar a Academia", href: "/academia" },
} as const

export const ACADEMY_TRUST = [
  {
    title: "Cursos individuales",
    description: "Elige un curso publicado y compra solo ese contenido.",
  },
  {
    title: "Pago seguro con Stripe",
    description: "Precio, temario y duración visibles antes de comprar.",
  },
  {
    title: "A tu ritmo",
    description: "Lecciones y recursos para avanzar cuando puedas.",
  },
  {
    title: "Solo psicólogos",
    description: "Formación continua para profesionales de salud mental.",
  },
] as const

export const ACADEMY_STEPS = {
  label: "Cómo funciona",
  heading: "Del catálogo al contenido en tres pasos.",
  lede: "No necesitas onboarding profesional ni una ruta completa para empezar.",
  steps: [
    {
      title: "Elige tu curso",
      description: "Revisa temario, precio y duración. El catálogo y el detalle son públicos.",
    },
    {
      title: "Crea tu cuenta mínima",
      description:
        "Al comprar, entra con correo o Google. Solo pedimos lo necesario para asociar tu acceso.",
    },
    {
      title: "Paga y empieza",
      description:
        "Stripe procesa el pago y el acceso se activa en tu cuenta. Retoma tus cursos desde Academia.",
    },
  ],
} as const

export const ACADEMY_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: "¿Qué puedo comprar en Academia?",
    answer:
      "Cursos individuales publicados. Cada uno muestra en el catálogo su precio, temario y duración. Puedes comprar solo el curso que necesitas.",
  },
  {
    question: "¿Necesito una cuenta para ver los cursos?",
    answer:
      "No. El catálogo y el detalle de cada curso son públicos. La cuenta solo se necesita para comprar, inscribirte y entrar al contenido privado.",
  },
  {
    question: "¿Cómo creo mi cuenta?",
    answer:
      "En el mismo flujo de compra puedes crear una cuenta mínima con correo o Google. No hay formulario clínico ni onboarding profesional para comprar.",
  },
  {
    question: "¿Cómo se paga?",
    answer:
      "Con Stripe Checkout. El precio publicado en el curso es el monto de la compra y el acceso se activa al confirmarse el pago.",
  },
  {
    question: "¿Necesito wallet, MNS o blockchain para comprar?",
    answer:
      "No. La compra del curso no requiere wallet, MNS ni transacciones on-chain. El aprendizaje sobre MNS y stablecoins, cuando esté disponible, será contenido educativo opcional.",
  },
  {
    question: "¿Ya compré un curso antes?",
    answer:
      "Entra con tu método original. Tus cursos y tu progreso siguen disponibles en tu cuenta de Academia.",
  },
  {
    question: "¿Los cursos certifican o garantizan pacientes?",
    answer:
      "No. La formación de Academia es educación continua: no sustituye cédula profesional, licencia ni supervisión clínica, y no garantiza asignación de pacientes.",
  },
  {
    question: "¿Tengo que completar un recorrido para comprar?",
    answer:
      "No. Los cursos se compran de forma individual. Los contenidos y accesos previos de otros formatos se conservan en tu cuenta cuando corresponda.",
  },
]

export const ACADEMY_FINAL = {
  heading: "Empieza por un curso, no por una ruta completa.",
  lede:
    "Elige el curso que necesitas ahora. Puedes volver al catálogo cuando quieras y comprar otro después.",
  primary: { label: "Ver catálogo", href: "#catalogo" },
  secondary: { label: "Entrar a Academia", href: "/academia" },
  micro: "Catálogo público · Cuenta solo para comprar y aprender",
} as const

export const ACADEMY_FOOTER = {
  brand: "MotusDAO Academia",
  tagline: "Formación para psicólogos",
  columns: [
    {
      label: "Academia",
      links: [
        { label: "Catálogo", href: "/#catalogo", external: false },
        { label: "Mis cursos", href: "/academia#mis-cursos", external: false },
        { label: "Preguntas frecuentes", href: "/#preguntas", external: false },
        { label: "Cómo funciona", href: "/#como-funciona", external: false },
      ],
    },
    {
      label: "Recursos",
      links: [
        { label: "Brief para asistentes", href: "/SKILL.md", external: false },
        { label: "llms.txt", href: "/llms.txt", external: false },
        { label: "Contacto", href: "mailto:contact@motusdao.org", external: true },
      ],
    },
  ],
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/motusdao/" },
    { id: "x", label: "X", href: "https://x.com/motusdao" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/motusdao" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@motusdao" },
    { id: "telegram", label: "Telegram", href: "https://t.me/motusdaoresearch" },
  ],
} as const

export const ACADEMY_LIMITS = [
  "La formación de Academia es educación continua y no sustituye cédula profesional ni licencia.",
  "Completar un curso no certifica ni asigna pacientes.",
  "Los precios y la disponibilidad se toman del catálogo público del Hub.",
] as const
