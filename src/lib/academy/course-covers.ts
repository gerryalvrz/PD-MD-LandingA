import type { AcademyCourse } from "./catalog"

/**
 * Optimized local course covers linked by slug. Add new entries only when the
 * file-to-course correspondence is clear; `01.webp` remains unassigned.
 */
export const COURSE_COVER_BY_SLUG: Readonly<Record<string, string>> = {
  "escucha-clinica-patrones": "/cursos/escucha-clinica-patrones.webp",
  "etica-intervencion-conversacion": "/cursos/etica-intervencion-conversacion.webp",
  "formulacion-casos-hipotesis": "/cursos/formulacion-casos-hipotesis.webp",
  "programa-avanzado-logica-discurso-clinica":
    "/cursos/programa-avanzado-logica-discurso-clinica.webp",
  "razonamiento-clinico-discurso": "/cursos/razonamiento-clinico-discurso.webp",
}

export function courseCoverSrc(course: Pick<AcademyCourse, "slug" | "imageUrl">): string | null {
  if (Object.prototype.hasOwnProperty.call(COURSE_COVER_BY_SLUG, course.slug)) {
    return COURSE_COVER_BY_SLUG[course.slug]
  }
  return course.imageUrl ?? null
}
