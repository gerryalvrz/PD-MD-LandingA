/**
 * Commercial copy for the standalone Academia landing.
 * Prices, courses, and availability always come from the Hub's public catalog.
 */

export const ACADEMY_META = {
  title: "MotusDAO Academia — Cursos de práctica clínica digital",
  description:
    "Cursos individuales para psicólogos. Revisa el catálogo y el temario sin registro, compra con Stripe sin crear cuenta y activa tu acceso desde el correo. La cuenta solo se necesita para entrar al contenido.",
  orgName: "MotusDAO Academia",
  orgEmail: "contact@motusdao.org",
  footerBrand: "MotusDAO Academia · Formación para psicólogos",
  footerLegal: "© 2026 MotusDAO · Todos los derechos reservados.",
  audience: "MotusDAO Academia · Solo psicólogos",
  headline: "Nuevas perspectivas. Una mejor práctica clínica.",
  lede: "Formación especializada para profesionales de la Salud Mental.",
  heroSecondary: "Desde USD 15 · Sin suscripción.",
} as const

export const ACADEMY_NAV = [
  { label: "Catálogo", href: "/#catalogo" },
  { label: "Mis cursos", href: "/academia/mis-cursos" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Preguntas", href: "/#preguntas" },
] as const

export const ACADEMY_HERO_ACTIONS = {
  primary: { label: "Explorar cursos", href: "#catalogo" },
} as const

export const ACADEMY_ACCOUNT_ACTION = {
  label: "Mi cuenta",
  href: "/academia/mi-cuenta",
} as const

export const ACADEMY_TEACHERS_COPY = {
  heading: "Conoce a nuestros docentes",
} as const

export type AcademyTeacherProfile = {
  displayName: string
  subtitle: string
  bio: string
  education: ReadonlyArray<string>
  links: ReadonlyArray<{ label: string; href: string; external?: boolean }>
}

const BENJAMIN_BUZALI_PROFILE: AcademyTeacherProfile = {
  displayName: "Mtro. Benjamin Buzali.",
  subtitle: "Psicólogo, psicoterapeuta y cofundador de MotusDAO.",
  bio: "Su trabajo integra el psicoanálisis, la lógica formal y el análisis del discurso aplicados al razonamiento clínico. Cuenta con experiencia en atención psicológica, formación de profesionales y desarrollo de contenidos especializados en psicoterapia.",
  education: [
    "Licenciatura en Psicología · Universidad del Valle de México.",
    "Maestría en Psicoterapia · Universidad Humanitas.",
    "Experiencia clínica · Fundación Ellen West.",
  ],
  links: [
    { label: "Explorar sus cursos", href: "#catalogo", external: false },
    {
      label: "Canal educativo",
      href: "https://www.youtube.com/@benjaminbuzali9254",
      external: true,
    },
  ],
}

export const ACADEMY_TEACHER_PROFILES: Readonly<Record<string, AcademyTeacherProfile>> = {
  "maestro benjamin buzali": BENJAMIN_BUZALI_PROFILE,
  "benjamin buzali": BENJAMIN_BUZALI_PROFILE,
}

export const ACADEMY_LEARNING_COPY = {
  label: "Experiencia de aprendizaje",
  heading: "Un aula online para aprender con claridad.",
  lede: "Una experiencia enfocada en el contenido del curso, accesible desde tu cuenta.",
  points: [
    {
      title: "Aprendizaje online",
      description: "Estudia desde tu dispositivo, a tu ritmo.",
    },
    {
      title: "Acceso a las lecciones",
      description: "Cada curso reúne sus lecciones y materiales en un solo lugar.",
    },
    {
      title: "Seguimiento del aprendizaje",
      description: "Consulta tu avance y retoma el contenido desde tu cuenta.",
    },
  ],
} as const

export const ACADEMY_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: "¿Cómo compro un curso?",
    answer:
      "Elige el curso que te interesa y pulsa «Comprar curso». Pagas directamente en Stripe con tu correo y datos de pago, sin crear cuenta ni conectar una wallet. Después recibirás un correo para activar tu cuenta y reclamar el curso; si ya tienes cuenta, conservas tu identidad y tus cursos.",
  },
  {
    question: "¿Necesito una membresía?",
    answer:
      "No. Cada curso se compra de forma individual. No hay membresía obligatoria ni recorrido previo para comprar.",
  },
  {
    question: "¿Cuándo puedo acceder?",
    answer:
      "Cuando el pago se confirma, recibes un correo para activar tu cuenta y reclamar el curso. Si cierras la página después de pagar, el mismo enlace del correo sirve para recuperar tu compra, o puedes pedir un reenvío desde «Recuperar mi compra».",
  },
  {
    question: "¿Durante cuánto tiempo tendré acceso?",
    answer:
      "Los cursos individuales publicados actualmente son de pago único y permanecen disponibles en tu cuenta. Si un curso tuviera otra modalidad, se indicará en su detalle antes de comprar.",
  },
  {
    question: "¿Qué incluye el precio?",
    answer:
      "Incluye el acceso al curso que compras: sus lecciones y los materiales publicados en él. No incluye otros cursos, servicios de supervisión ni otros productos de MotusDAO.",
  },
  {
    question: "¿Cómo ingreso a mis cursos?",
    answer:
      "Entra a Academia con tu cuenta y abre «Mis cursos». Ahí verás tus cursos y podrás retomar tus lecciones y tu progreso.",
  },
  {
    question: "¿Cómo obtengo soporte?",
    answer:
      "Envía tu consulta a contact@motusdao.org indicando el correo de tu cuenta y el nombre del curso. Te ayudaremos por ese medio.",
  },
]

export const ACADEMY_FOOTER = {
  brand: "MotusDAO Academia",
  tagline: "Formación especializada para profesionales de la Salud Mental.",
  note: "Academia es un producto de MotusDAO.",
  columns: [
    {
      label: "Academia",
      links: [
        { label: "Catálogo", href: "/#catalogo", external: false },
        { label: "Mis cursos", href: "/academia/mis-cursos", external: false },
        { label: "Cómo funciona", href: "/#como-funciona", external: false },
        { label: "Preguntas frecuentes", href: "/#preguntas", external: false },
      ],
    },
    {
      label: "Soporte",
      links: [{ label: "Contacto", href: "mailto:contact@motusdao.org", external: true }],
    },
    {
      label: "Legal",
      links: [
        { label: "Términos", href: "https://app.motusdao.org/terms", external: true },
        { label: "Privacidad", href: "https://app.motusdao.org/privacy", external: true },
      ],
    },
  ],
} as const

export const ACADEMY_LIMITS = [
  "La formación de Academia es educación continua y no sustituye cédula profesional ni licencia.",
  "Completar un curso no certifica ni asigna pacientes.",
  "Los precios y la disponibilidad se toman del catálogo público del Hub.",
] as const

export type AcademyOpenClass = {
  title: string
  speakerName: string
  speakerCredentials?: string
  imageSrc?: string | null
  imageAlt?: string
  date: string
  time: string
  modality: string
  registrationUrl: string
}

/** Keep empty until a real free seminar has a working registration URL. */
export const ACADEMY_OPEN_CLASSES: ReadonlyArray<AcademyOpenClass> = []

export type AcademyTestimonial = {
  quote: string
  name: string
  context?: string
  imageSrc?: string | null
}

export type AcademyCollaboration = {
  name: string
  description?: string
  logoSrc?: string | null
  href?: string
}

/** Keep empty until real testimonials, outcomes, or verified collaborations exist. */
export const ACADEMY_TESTIMONIALS: ReadonlyArray<AcademyTestimonial> = []
export const ACADEMY_COLLABORATIONS: ReadonlyArray<AcademyCollaboration> = []
