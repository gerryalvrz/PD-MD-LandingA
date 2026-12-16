import { AcademySectionHeading } from "@/components/landing/AcademySection"
import { MediaSlot } from "@/components/landing/MediaSlot"
import {
  ACADEMY_TEACHER_PROFILES,
  ACADEMY_TEACHERS_COPY,
} from "@/content/academy"
import { courseLessonCount, type AcademyCourse } from "@/lib/academy/catalog"
import {
  collectAcademyTeachers,
  normalizeTeacherName,
} from "@/lib/academy/teachers"
import { T } from "@/lib/landing-theme"

export function TeachersSection({
  dark,
  courses,
}: {
  dark: boolean
  courses: AcademyCourse[]
}) {
  const tok = dark ? T.dark : T.light
  const teachers = collectAcademyTeachers(courses)
  const secondary = dark ? "rgba(255,255,255,0.78)" : "rgba(14,10,26,0.76)"
  const tertiary = dark ? "rgba(255,255,255,0.62)" : "rgba(14,10,26,0.62)"
  const hairline = dark ? "rgba(255,255,255,0.14)" : "rgba(14,10,26,0.14)"
  const linkUnderline = dark ? "rgba(255,255,255,0.28)" : "rgba(14,10,26,0.28)"

  if (teachers.length === 0) return null

  return (
    <section
      id="docentes"
      style={{
        background: `linear-gradient(180deg, ${tok.bgAlt} 0%, ${tok.bg} 100%)`,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ maxWidth: 760, marginBottom: 40 }}>
          <AcademySectionHeading tok={tok}>{ACADEMY_TEACHERS_COPY.heading}</AcademySectionHeading>
        </div>

        <div style={{ display: "grid", gap: "clamp(48px, 8vw, 96px)" }}>
          {teachers.map((teacher) => {
            const profile = ACADEMY_TEACHER_PROFILES[normalizeTeacherName(teacher.name)]
            const teacherCourseSlugs = new Set(teacher.courses.map((course) => course.slug))
            const teacherCourses = courses.filter((course) => teacherCourseSlugs.has(course.slug))
            const courseCount = teacherCourses.length
            const lessonCount = teacherCourses.reduce(
              (total, course) => total + courseLessonCount(course),
              0,
            )
            const displayName = profile?.displayName ?? teacher.name
            const subtitle = profile?.subtitle ?? teacher.title
            const bio = profile?.bio ?? teacher.bio
            const education = profile?.education ?? []
            const links = profile?.links ?? []

            return (
              <article
                key={teacher.name}
                className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(200px,300px)_1fr] sm:items-start md:gap-12"
              >
                <MediaSlot
                  dark={dark}
                  src={teacher.imageUrl}
                  alt={`Retrato de ${displayName}`}
                  ratio="4 / 5"
                  loading="lazy"
                  style={{ maxWidth: 360 }}
                />

                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-jura)",
                      fontWeight: 700,
                      fontSize: "clamp(28px, 3.2vw, 40px)",
                      lineHeight: 1.12,
                      letterSpacing: "-0.025em",
                      color: tok.t1,
                      marginBottom: 10,
                    }}
                  >
                    {displayName}
                  </h3>

                  {subtitle ? (
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: 15,
                        lineHeight: 1.55,
                        color: dark ? "rgba(255,255,255,0.86)" : "rgba(14,10,26,0.84)",
                        marginBottom: 16,
                      }}
                    >
                      {subtitle}
                    </p>
                  ) : null}

                  {bio ? (
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: 15,
                        lineHeight: 1.7,
                        color: secondary,
                        marginBottom: 24,
                      }}
                    >
                      {bio}
                    </p>
                  ) : null}

                  {education.length > 0 ? (
                    <div style={{ paddingTop: 20, borderTop: `1px solid ${hairline}` }}>
                      <p
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: tertiary,
                          marginBottom: 12,
                        }}
                      >
                        Formación y trayectoria
                      </p>
                      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 9 }}>
                        {education.map((line) => (
                          <li
                            key={line}
                            style={{
                              fontFamily: "var(--font-inter)",
                              fontSize: 14,
                              lineHeight: 1.55,
                              color: secondary,
                            }}
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {courseCount > 0 || lessonCount > 0 ? (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "18px 40px",
                        marginTop: 24,
                        paddingTop: 20,
                        borderTop: `1px solid ${hairline}`,
                      }}
                    >
                      {courseCount > 0 ? (
                        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                          <span
                            style={{
                              fontFamily: "var(--font-jura)",
                              fontWeight: 700,
                              fontSize: 30,
                              lineHeight: 1,
                              color: tok.t1,
                            }}
                          >
                            {courseCount}
                          </span>
                          <span style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: secondary }}>
                            {courseCount === 1 ? "curso" : "cursos"}
                          </span>
                        </div>
                      ) : null}
                      {lessonCount > 0 ? (
                        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                          <span
                            style={{
                              fontFamily: "var(--font-jura)",
                              fontWeight: 700,
                              fontSize: 30,
                              lineHeight: 1,
                              color: tok.t1,
                            }}
                          >
                            {lessonCount}
                          </span>
                          <span style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: secondary }}>
                            {lessonCount === 1 ? "lección" : "lecciones"}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {links.length > 0 ? (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "12px 26px",
                        marginTop: 22,
                      }}
                    >
                      {links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          {...(link.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          style={{
                            fontFamily: "var(--font-inter)",
                            fontSize: 13,
                            fontWeight: 500,
                            color: tok.t1,
                            textDecoration: "none",
                            borderBottom: `1px solid ${linkUnderline}`,
                            paddingBottom: 3,
                          }}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
