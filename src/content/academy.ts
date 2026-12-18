/**
 * Commercial copy for the standalone Academia landing.
 * Prices, courses, and availability always come from the Hub's public catalog.
 */

export const ACADEMY_META = {
  title: "MotusDAO Academia — Cursos de práctica clínica digital",
  description:
    "Cursos individuales para psicólogos. Revisa el catálogo y el temario, entra con Google o correo y paga con Stripe. Tu curso queda en tu cuenta al instante.",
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
  profiles?: ReadonlyArray<{
    label: string
    description?: string
    href: string
  }>
  publications?: ReadonlyArray<{
    title: string
    href: string
    note?: string
  }>
  media?: {
    title: string
    embedUrl: string
    playlistUrl?: string
  }
}

const BENJAMIN_ACADEMIA_PROFILE_URL =
  "https://independent.academia.edu/BenjaminBuzali"
const BENJAMIN_YOUTUBE_URL = "https://www.youtube.com/@benjaminbuzali9254"
const BENJAMIN_YOUTUBE_PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PLAuRB1PpL4wvo7DL8Ez7fF1axiNu6hYR9"
const BENJAMIN_YOUTUBE_PLAYLIST_EMBED_URL =
  "https://www.youtube-nocookie.com/embed/videoseries?list=PLAuRB1PpL4wvo7DL8Ez7fF1axiNu6hYR9"

const BENJAMIN_BUZALI_PROFILE: AcademyTeacherProfile = {
  displayName: "Mtro. Benjamin Buzali.",
  subtitle:
    "Psicólogo, psicoterapeuta y cofundador de MotusDAO. Docente, autor y creador de contenidos especializados en psicoterapia.",
  bio: "Experto en anorexia, bulimia y trastornos graves, como la neurosis borderline y la psicosis. Su trabajo integra el psicoanálisis, la lógica formal y el análisis del discurso aplicados al razonamiento clínico. Forma profesionales a través de sus cursos, publicaciones y contenidos educativos. Ha presentado su trabajo en la Universidad de la Sorbona, París (2020), la UNAM, la UVM y la Universidad Privada del Norte (Perú), así como en el Congreso Internacional para el Tratamiento de los TCA-TLP y Adicciones, en Puebla.",
  education: [
    "Licenciatura en Psicología · Universidad del Valle de México.",
    "Maestría en Psicoterapia · Universidad Humanitas.",
    "Experiencia clínica · Fundación Ellen West.",
  ],
  links: [],
  profiles: [
    {
      label: "Academia.edu",
      description: "Perfil académico",
      href: BENJAMIN_ACADEMIA_PROFILE_URL,
    },
    {
      label: "YouTube",
      description: "Canal educativo",
      href: BENJAMIN_YOUTUBE_URL,
    },
    {
      label: "Playlist educativa",
      description: "Contenidos seleccionados",
      href: BENJAMIN_YOUTUBE_PLAYLIST_URL,
    },
  ],
  publications: [
    {
      title: "Envy within borderline personality organization",
      note: "Presentado en la Universidad de la Sorbona, París · 2020",
      href: "https://www.academia.edu/44350941/Envy_within_borderline_personality_organization_Its_formation_and_expression_in_individual_and_social_psychology",
    },
    {
      title: "La ética precede al saber del inconsciente",
      href: "https://www.academia.edu/68553155/La_%C3%A9tica_precede_al_saber_del_inconsciente_Una_propuesta_alterna_en_torno_a_la_lectoescritura_del_saber_Propuesta_de_una_cl%C3%ADnica_del_signo_y_una_cl%C3%ADnica_del_significante",
    },
    {
      title: "Introducción al análisis aplicado y psicoanálisis lógico-matemático",
      href: "https://www.academia.edu/120348012/Introducci%C3%B3n_al_curso_An%C3%A1lisis_aplicado_y_psicoan%C3%A1lisis_l%C3%B3gico_matem%C3%A1tico_para_psicoterapeutas_y_psicoanalistas",
    },
  ],
  media: {
    title: "Conoce su metodología a través de sus contenidos educativos",
    embedUrl: BENJAMIN_YOUTUBE_PLAYLIST_EMBED_URL,
    playlistUrl: BENJAMIN_YOUTUBE_PLAYLIST_URL,
  },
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
      "Elige el curso que te interesa y pulsa «Comprar curso». Entra con Google o correo (sin wallet ni seed phrase); si es tu primera vez, creamos tu cuenta. Después pagas con Stripe y el curso queda en tu cuenta. Tras tu primer acceso puedes activar Face ID o Touch ID para entrar más rápido.",
  },
  {
    question: "¿Necesito una membresía?",
    answer:
      "No. Cada curso se compra de forma individual. No hay membresía obligatoria ni recorrido previo para comprar.",
  },
  {
    question: "¿Cuándo puedo acceder?",
    answer:
      "Cuando el pago se confirma, el curso aparece en tu cuenta. Si tienes una compra de invitado anterior, puedes recuperarla con el enlace del correo o desde «Recuperar mi compra».",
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
