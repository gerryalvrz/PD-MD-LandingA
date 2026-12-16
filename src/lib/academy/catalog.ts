/**
 * Public Academy catalog consumed by the standalone landing.
 *
 * The Hub remains the source of truth for published courses, prices, modules,
 * and availability. This module only adapts that public API for the landing:
 * it never writes to the LMS and never invents course data.
 */

export const DEFAULT_HUB_ORIGIN = "https://app.motusdao.org"

/** Progressive route blocks stay available in the Hub but are not part of the public course offer. */
export const ROUTE_BLOCK_SLUGS = new Set([
  "01-genesis",
  "02-fundamentos",
  "03-praxis",
  "04-validacion",
  "05-portal-clinico",
  // Legacy aliases resolved by the Hub to the same route blocks.
  "genesis",
  "fundamentos-clinica-digital",
  "01-fundamentos",
  "02-practica-digital",
  "practica-digital",
  "praxis",
  "validacion",
  "portal-clinico",
])

/** Legacy demo course hidden from the public Academy catalog. */
export const HIDDEN_LEGACY_SLUGS = new Set(["curso-online"])

export type AcademyLesson = {
  id: string
  title: string
  slug: string
  summary?: string | null
  duration?: number | null
  order?: number | null
  isFreePreview?: boolean
}

export type AcademyModule = {
  id: string
  title: string
  summary?: string | null
  order?: number | null
  lessons: AcademyLesson[]
}

export type AcademyCourse = {
  id: string
  title: string
  slug: string
  summary: string
  description?: string | null
  imageUrl?: string | null
  category?: string | null
  difficulty?: string | null
  instructor?: string | null
  instructorTitle?: string | null
  instructorBio?: string | null
  instructorImage?: string | null
  learningOutcomes?: unknown
  priceAmount?: string | number | null
  priceCurrency?: string | null
  billingInterval?: string | null
  isFree?: boolean
  modules: AcademyModule[]
}

export type AcademyCatalogResult = {
  courses: AcademyCourse[]
  error: boolean
}

export function getHubOrigin(): string {
  const raw = process.env.HUB_ORIGIN || process.env.NEXT_PUBLIC_HUB_ORIGIN || DEFAULT_HUB_ORIGIN
  return raw.replace(/\/$/, "")
}

/** Published individual courses only; the API already filters `isPublished`. */
export function isIndividualCourse(course: Pick<AcademyCourse, "slug">): boolean {
  return !ROUTE_BLOCK_SLUGS.has(course.slug) && !HIDDEN_LEGACY_SLUGS.has(course.slug)
}

export function selectIndividualCourses(courses: readonly AcademyCourse[]): AcademyCourse[] {
  return courses.filter((course) => isIndividualCourse(course))
}

export function courseLessons(course: AcademyCourse): AcademyLesson[] {
  return course.modules.flatMap((courseModule) => courseModule.lessons ?? [])
}

export function courseLessonCount(course: AcademyCourse): number {
  return courseLessons(course).length
}

export function courseDurationMinutes(course: AcademyCourse): number {
  return courseLessons(course).reduce((total, lesson) => total + (lesson.duration || 0), 0)
}

export function courseLearningOutcomes(course: AcademyCourse): string[] {
  if (!Array.isArray(course.learningOutcomes)) return []
  return course.learningOutcomes.filter((item): item is string => typeof item === "string")
}

export function coursePriceAmount(course: AcademyCourse): number {
  const amount = Number(course.priceAmount)
  return Number.isFinite(amount) ? amount : 0
}

export function courseRequiresPayment(course: AcademyCourse): boolean {
  return !course.isFree && coursePriceAmount(course) > 0
}

export function courseCurrency(course: AcademyCourse): string {
  return (course.priceCurrency || "USD").toUpperCase()
}

export function coursePriceLabel(course: AcademyCourse): string {
  if (!courseRequiresPayment(course)) return "Gratis"
  const amount = coursePriceAmount(course)
  const display = Number.isInteger(amount) ? amount.toFixed(0) : amount.toFixed(2)
  return `${courseCurrency(course)} ${display}`
}

export function coursePriceSuffix(course: AcademyCourse): string {
  if (!courseRequiresPayment(course)) return ""
  return course.billingInterval === "monthly" ? "/mes" : "pago único"
}

export function courseDurationLabel(course: AcademyCourse): string | null {
  const minutes = courseDurationMinutes(course)
  if (!minutes) return null
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return remainder ? `${hours} h ${remainder} min` : `${hours} h`
}

export function courseDifficultyLabel(difficulty?: string | null): string | null {
  switch (difficulty) {
    case "beginner":
      return "Principiante"
    case "intermediate":
      return "Intermedio"
    case "advanced":
      return "Avanzado"
    default:
      return null
  }
}

/**
 * Reads the Hub's public catalog. Failures degrade to an empty list so the
 * landing never fabricates courses or prices when the Hub is unavailable.
 */
export async function getAcademyCatalog(): Promise<AcademyCatalogResult> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8_000)

  try {
    const response = await fetch(`${getHubOrigin()}/api/courses`, {
      headers: { accept: "application/json" },
      next: { revalidate: 300, tags: ["academy-courses"] },
      signal: controller.signal,
    })

    if (!response.ok) {
      return { courses: [], error: true }
    }

    const body = (await response.json()) as { courses?: unknown }
    if (!Array.isArray(body.courses)) {
      return { courses: [], error: true }
    }

    const courses = selectIndividualCourses(body.courses as AcademyCourse[])
    return { courses, error: false }
  } catch {
    return { courses: [], error: true }
  } finally {
    clearTimeout(timeout)
  }
}
