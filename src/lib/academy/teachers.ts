import type { AcademyCourse } from "./catalog"

const TEACHER_IMAGE_BY_NAME: Readonly<Record<string, string>> = {
  "maestro benjamin buzali": "/cursos/benjamin-buzali.webp",
  "benjamin buzali": "/cursos/benjamin-buzali.webp",
}

export function normalizeTeacherName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
}

function teacherImageSrc(name: string): string | null {
  return TEACHER_IMAGE_BY_NAME[normalizeTeacherName(name)] ?? null
}

export type AcademyTeacher = {
  name: string
  title: string | null
  bio: string | null
  imageUrl: string | null
  courses: { id: string; title: string; slug: string }[]
}

/** Collects real instructors from the published catalog, without inventing profiles. */
export function collectAcademyTeachers(courses: readonly AcademyCourse[]): AcademyTeacher[] {
  const teachers = new Map<string, AcademyTeacher>()

  for (const course of courses) {
    const name = course.instructor?.trim()
    if (!name) continue

    const fallbackImage = teacherImageSrc(name)
    const current = teachers.get(name) ?? {
      name,
      title: course.instructorTitle ?? null,
      bio: course.instructorBio ?? null,
      imageUrl: course.instructorImage ?? fallbackImage,
      courses: [],
    }

    if (!current.title && course.instructorTitle) current.title = course.instructorTitle
    if (!current.bio && course.instructorBio) current.bio = course.instructorBio
    if (!current.imageUrl) current.imageUrl = course.instructorImage ?? fallbackImage

    if (!current.courses.some((item) => item.id === course.id)) {
      current.courses.push({ id: course.id, title: course.title, slug: course.slug })
    }

    teachers.set(name, current)
  }

  return Array.from(teachers.values())
}
