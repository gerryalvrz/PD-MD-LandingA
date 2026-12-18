import Link from "next/link"
import {
  ACADEMY_ACCOUNT_ACTION,
  ACADEMY_FAQS,
  ACADEMY_FOOTER,
  ACADEMY_HERO_ACTIONS,
  ACADEMY_LEARNING_COPY,
  ACADEMY_LIMITS,
  ACADEMY_META,
  ACADEMY_TEACHER_PROFILES,
  ACADEMY_TEACHERS_COPY,
} from "@/content/academy"
import {
  courseDurationLabel,
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  type AcademyCourse,
} from "@/lib/academy/catalog"
import { collectAcademyTeachers, normalizeTeacherName } from "@/lib/academy/teachers"

/** Shared server-rendered copy for crawlers, agents, and no-JS visitors. */
export function AcademySemanticBody({ courses }: { courses: AcademyCourse[] }) {
  const teachers = collectAcademyTeachers(courses)

  return (
    <>
      <header>
        <p>{ACADEMY_META.audience}</p>
        <h1>{ACADEMY_META.headline}</h1>
        <p>{ACADEMY_META.lede}</p>
        <p>{ACADEMY_META.heroSecondary}</p>
        <p>
          <Link href={ACADEMY_HERO_ACTIONS.primary.href}>{ACADEMY_HERO_ACTIONS.primary.label}</Link>
          {" · "}
          <Link href={ACADEMY_ACCOUNT_ACTION.href}>{ACADEMY_ACCOUNT_ACTION.label}</Link>
          {" · "}
          <Link href="/SKILL.md">Brief para asistentes</Link>
        </p>
      </header>

      <section aria-label="Catálogo de cursos">
        <h2>Explora nuestros cursos</h2>
        {courses.length === 0 ? (
          <p>Consulta el catálogo actualizado en Academia.</p>
        ) : (
          <ul>
            {courses.map((course) => {
              const duration = courseDurationLabel(course)
              const lessons = courseLessonCount(course)
              const price = coursePriceLabel(course)
              const suffix = coursePriceSuffix(course)
              return (
                <li key={course.id}>
                  <h3>
                    <Link href={`/academia/${course.slug}`}>{course.title}</Link>
                  </h3>
                  <p>{course.summary}</p>
                  {course.instructor ? <p>Docente: {course.instructor}</p> : null}
                  <p>
                    Online · {lessons} lecciones{duration ? ` · ${duration}` : ""}
                  </p>
                  <p>
                    {price}
                    {suffix ? ` ${suffix}` : ""}
                  </p>
                  <p>
                    <Link href={`/academia/${course.slug}`}>Ver curso</Link>
                  </p>
                </li>
              )
            })}
          </ul>
        )}
        <p>
          <Link href="/academia">Entrar a Academia</Link>
        </p>
      </section>

      {teachers.length > 0 ? (
        <section aria-label={ACADEMY_TEACHERS_COPY.heading}>
          <h2>{ACADEMY_TEACHERS_COPY.heading}</h2>
          {teachers.map((teacher) => {
            const profile = ACADEMY_TEACHER_PROFILES[normalizeTeacherName(teacher.name)]
            const teacherCourseSlugs = new Set(teacher.courses.map((course) => course.slug))
            const teacherCourses = courses.filter((course) => teacherCourseSlugs.has(course.slug))
            const lessonCount = teacherCourses.reduce(
              (total, course) => total + courseLessonCount(course),
              0,
            )
            const displayName = profile?.displayName ?? teacher.name
            const subtitle = profile?.subtitle ?? teacher.title
            const bio = profile?.bio ?? teacher.bio
            const education = profile?.education ?? []
            const links = profile?.links ?? []
            const profiles = profile?.profiles ?? []
            const publications = profile?.publications ?? []
            const media = profile?.media ?? null

            return (
              <article key={teacher.name}>
                <h3>{displayName}</h3>
                {subtitle ? <p>{subtitle}</p> : null}
                {bio ? <p>{bio}</p> : null}
                {education.length > 0 ? (
                  <ul>
                    {education.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : null}
                {publications.length > 0 ? (
                  <div>
                    <h4>Publicaciones seleccionadas</h4>
                    <ul>
                      {publications.map((publication) => (
                        <li key={publication.href}>
                          <a
                            href={publication.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {publication.title}
                          </a>
                          {publication.note ? ` — ${publication.note}` : ""}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {profiles.length > 0 ? (
                  <div>
                    <h4>Perfiles públicos</h4>
                    <ul>
                      {profiles.map((item) => (
                        <li key={item.href}>
                          <a href={item.href} target="_blank" rel="noopener noreferrer">
                            {item.label}
                          </a>
                          {item.description ? ` — ${item.description}` : ""}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {media?.playlistUrl ? (
                  <p>
                    <a
                      href={media.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Muestra audiovisual: {media.title}
                    </a>
                  </p>
                ) : null}
                <p>
                  {teacherCourses.length} {teacherCourses.length === 1 ? "curso" : "cursos"} ·{" "}
                  {lessonCount} {lessonCount === 1 ? "lección" : "lecciones"}
                </p>
                {links.length > 0 ? (
                  <p>
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </article>
            )
          })}
        </section>
      ) : null}

      <section aria-label={ACADEMY_LEARNING_COPY.label}>
        <h2>{ACADEMY_LEARNING_COPY.heading}</h2>
        <p>{ACADEMY_LEARNING_COPY.lede}</p>
        <ul>
          {ACADEMY_LEARNING_COPY.points.map((point) => (
            <li key={point.title}>
              <strong>{point.title}</strong> — {point.description}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes</h2>
        {ACADEMY_FAQS.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <footer>
        <h2>Límites</h2>
        <ul>
          {ACADEMY_LIMITS.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {ACADEMY_FOOTER.columns.map((column) => (
          <div key={column.label}>
            <h2>{column.label}</h2>
            <ul>
              {column.links.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    <Link href={item.href}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          {ACADEMY_FOOTER.note} {ACADEMY_META.footerLegal}
        </p>
      </footer>
    </>
  )
}
