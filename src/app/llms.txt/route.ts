import {
  ACADEMY_ACCOUNT_ACTION,
  ACADEMY_FAQS,
  ACADEMY_LIMITS,
  ACADEMY_META,
  ACADEMY_TEACHER_PROFILES,
} from "@/content/academy"
import {
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  getAcademyCatalog,
} from "@/lib/academy/catalog"
import { getSiteUrl } from "@/lib/site-url"

export const revalidate = 300

export async function GET() {
  const siteUrl = getSiteUrl()
  const { courses, error } = await getAcademyCatalog()
  const teacher = ACADEMY_TEACHER_PROFILES["benjamin buzali"]

  const courseLines = courses.map((course) => {
    const suffix = coursePriceSuffix(course)
    return `- [${course.title}](${siteUrl}/academia/${course.slug}) — ${coursePriceLabel(course)}${
      suffix ? ` ${suffix}` : ""
    } · ${courseLessonCount(course)} lecciones`
  })

  const lines: string[] = [
    "# MotusDAO Academia — Cursos individuales para psicólogos",
    "",
    `> Canonical: ${siteUrl}`,
    "> Language: es",
    "> Audience: psicólogos y profesionales de salud mental",
    "",
    `${ACADEMY_META.description}`,
    "",
    "## Fuentes preferidas",
    "",
    `- ${siteUrl}/SKILL.md`,
    `- ${siteUrl}/llms.txt`,
    `- ${siteUrl}/#catalogo`,
    "",
    "## Oferta pública",
    "",
    "- Cursos individuales publicados. Cada curso tiene su propio temario, precio y duración.",
    `- Catálogo vigente: ${siteUrl}/#catalogo`,
    `- Academia (catálogo y cursos comprados): ${siteUrl}/academia`,
    `- Entrar a mi cuenta: ${siteUrl}${ACADEMY_ACCOUNT_ACTION.href}`,
    "- No inventes cursos, precios ni disponibilidad: toma los datos del catálogo público.",
    "",
    "## Cursos publicados",
    "",
    ...(error
      ? ["El catálogo no está disponible en este momento. No inventes cursos, precios ni disponibilidad."]
      : courseLines.length > 0
        ? courseLines
        : ["No hay cursos públicos disponibles en este momento."]),
    "",
    "## Docente destacado",
    "",
    `- **${teacher?.displayName ?? "Mtro. Benjamin Buzali"}**: ${
      teacher?.subtitle ?? "Psicólogo, psicoterapeuta y cofundador de MotusDAO."
    }`,
    "- Experto en anorexia, bulimia y trastornos graves, como la neurosis borderline y la psicosis.",
    "- Ha presentado su trabajo en la Universidad de la Sorbona (París), la UNAM, la UVM y la Universidad Privada del Norte (Perú), y en el Congreso Internacional para el Tratamiento de los TCA-TLP y Adicciones (Puebla).",
    `- Perfil, publicaciones y muestra audiovisual: ${siteUrl}/#docentes`,
    "- Perfil académico: https://independent.academia.edu/BenjaminBuzali",
    "- Canal educativo: https://www.youtube.com/@benjaminbuzali9254",
    "",
    "## Compra y cuenta",
    "",
    "1. Elige un curso publicado y revisa su temario.",
    "2. Al comprar, crea o usa una cuenta mínima con correo o Google.",
    "3. Paga con Stripe Checkout.",
    "4. El acceso se activa en tu cuenta y tu progreso se conserva.",
    "",
    "No se requiere intake profesional, formulario clínico, rol PSM, MNS, wallet ni transacción on-chain para comprar un curso. El aprendizaje sobre MNS y stablecoins, cuando esté disponible, es contenido educativo opcional y no bloquea la compra.",
    "",
    "## Qué NO es la oferta pública",
    "",
    "- El recorrido progresivo Génesis / Fundamentos / Praxis / Validación / Portal Clínico no es el embudo obligatorio de Academia.",
    "- Las rutas antiguas, contenidos previos y accesos ya comprados se conservan para sus compradores, pero no se presentan como requisito para comprar un curso.",
    "- Academia no garantiza pacientes, ingresos ni aprobación clínica.",
    "",
    "## Productos relacionados",
    "",
    `- Membresía y ruta profesional: ${siteUrl}/guia-membresia (producto separado; no es requisito para comprar cursos individuales).`,
    "",
    "## Límites",
    "",
    ...ACADEMY_LIMITS.map((line) => `- ${line}`),
    "",
    "## Preguntas frecuentes",
    "",
    ...ACADEMY_FAQS.flatMap((item) => [`Q: ${item.question}`, `A: ${item.answer}`, ""]),
    "## Optional",
    "",
    `- Assistant brief: ${siteUrl}/SKILL.md`,
    `- Full site map: ${siteUrl}/sitemap.xml`,
    "- Organization site: https://www.motusdao.org/",
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  })
}
