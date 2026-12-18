import { ArrowUpRight, ExternalLink, FileText, Play } from "lucide-react"
import { GlassCta } from "@/components/ui/glass-cta"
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
import { ACCENT, T } from "@/lib/landing-theme"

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
      <style>{`
        .academy-teacher-media summary { list-style: none; }
        .academy-teacher-media summary::-webkit-details-marker { display: none; }
        .academy-teacher-media summary:focus-visible { outline: 3px solid ${ACCENT.iris}; outline-offset: 4px; border-radius: 8px; }
      `}</style>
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
            const profiles = profile?.profiles ?? []
            const publications = profile?.publications ?? []
            const media = profile?.media ?? null

            return (
              <article
                key={teacher.name}
                className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(200px,300px)_1fr] sm:items-start md:gap-12"
              >
                <div>
                  <MediaSlot
                    dark={dark}
                    src={teacher.imageUrl}
                    alt={`Retrato de ${displayName}`}
                    ratio="4 / 5"
                    loading="lazy"
                    style={{ maxWidth: 360 }}
                  />

                  {profiles.length > 0 ? (
                    <div
                      style={{
                        marginTop: 18,
                        paddingTop: 16,
                        borderTop: `1px solid ${hairline}`,
                      }}
                    >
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
                        Perfiles públicos
                      </p>
                      <div style={{ display: "grid", gap: 8 }}>
                        {profiles.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 10,
                              padding: "10px 12px",
                              border: `1px solid ${hairline}`,
                              borderRadius: 12,
                              background: dark
                                ? "rgba(255,255,255,0.025)"
                                : "rgba(255,255,255,0.55)",
                              color: tok.t1,
                              fontFamily: "var(--font-inter)",
                              textDecoration: "none",
                            }}
                          >
                            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                              <span style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>
                                {item.label}
                              </span>
                              {item.description ? (
                                <span style={{ fontSize: 11, lineHeight: 1.3, color: secondary }}>
                                  {item.description}
                                </span>
                              ) : null}
                            </span>
                            <ExternalLink
                              size={14}
                              strokeWidth={1.8}
                              aria-hidden="true"
                              style={{ flexShrink: 0, opacity: 0.65 }}
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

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

                  {publications.length > 0 ? (
                    <div
                      style={{
                        marginTop: 24,
                        paddingTop: 20,
                        borderTop: `1px solid ${hairline}`,
                      }}
                    >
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
                        Publicaciones seleccionadas
                      </p>
                      <div style={{ display: "grid" }}>
                        {publications.map((publication, index) => (
                          <a
                            key={publication.href}
                            href={publication.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              justifyContent: "space-between",
                              gap: 14,
                              padding: "11px 0",
                              borderBottom:
                                index < publications.length - 1
                                  ? `1px solid ${hairline}`
                                  : "none",
                              color: tok.t1,
                              textDecoration: "none",
                            }}
                          >
                            <span style={{ display: "flex", alignItems: "flex-start", gap: 10, minWidth: 0 }}>
                              <FileText
                                size={15}
                                strokeWidth={1.8}
                                aria-hidden="true"
                                style={{ flexShrink: 0, marginTop: 2, color: ACCENT.iris }}
                              />
                              <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                                <span
                                  style={{
                                    fontFamily: "var(--font-inter)",
                                    fontSize: 13.5,
                                    fontWeight: 500,
                                    lineHeight: 1.45,
                                  }}
                                >
                                  {publication.title}
                                </span>
                                {publication.note ? (
                                  <span
                                    style={{
                                      fontFamily: "var(--font-inter)",
                                      fontSize: 11.5,
                                      fontWeight: 400,
                                      lineHeight: 1.35,
                                      color: tertiary,
                                    }}
                                  >
                                    {publication.note}
                                  </span>
                                ) : null}
                              </span>
                            </span>
                            <ArrowUpRight
                              size={14}
                              strokeWidth={1.8}
                              aria-hidden="true"
                              style={{ flexShrink: 0, marginTop: 3, opacity: 0.65 }}
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {media ? (
                    <details
                      className="academy-teacher-media"
                      style={{
                        marginTop: 24,
                        paddingTop: 20,
                        borderTop: `1px solid ${hairline}`,
                      }}
                    >
                      <summary
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 16,
                          cursor: "pointer",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                          <span
                            style={{
                              display: "grid",
                              width: 36,
                              height: 36,
                              flexShrink: 0,
                              placeItems: "center",
                              border: `1px solid ${hairline}`,
                              borderRadius: "50%",
                              background: dark
                                ? "rgba(255,255,255,0.04)"
                                : "rgba(255,255,255,0.6)",
                              color: ACCENT.iris,
                            }}
                          >
                            <Play size={14} fill="currentColor" aria-hidden="true" />
                          </span>
                          <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <span
                              style={{
                                fontFamily: "var(--font-inter)",
                                fontSize: 11,
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                color: tertiary,
                              }}
                            >
                              Muestra audiovisual
                            </span>
                            <span
                              style={{
                                fontFamily: "var(--font-inter)",
                                fontSize: 14,
                                fontWeight: 500,
                                lineHeight: 1.35,
                                color: tok.t1,
                              }}
                            >
                              {media.title}
                            </span>
                          </span>
                        </span>
                        <span style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: secondary, flexShrink: 0 }}>
                          Ver video
                        </span>
                      </summary>
                      <div
                        style={{
                          marginTop: 16,
                          overflow: "hidden",
                          borderRadius: 16,
                          border: `1px solid ${hairline}`,
                          background: "#000",
                        }}
                      >
                        <iframe
                          src={media.embedUrl}
                          title={`Muestra audiovisual de ${displayName}`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          style={{
                            display: "block",
                            width: "100%",
                            aspectRatio: "16 / 9",
                            border: 0,
                          }}
                        />
                      </div>
                      {media.playlistUrl ? (
                        <a
                          href={media.playlistUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            marginTop: 12,
                            fontFamily: "var(--font-inter)",
                            fontSize: 12,
                            fontWeight: 500,
                            color: secondary,
                            textDecoration: "none",
                            borderBottom: `1px solid ${linkUnderline}`,
                            paddingBottom: 2,
                          }}
                        >
                          Abrir playlist en YouTube
                          <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                        </a>
                      ) : null}
                    </details>
                  ) : null}

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "18px 28px",
                      marginTop: 24,
                      paddingTop: 20,
                      borderTop: `1px solid ${hairline}`,
                    }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 40px" }}>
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
                    <GlassCta href="#catalogo" dark={dark} small>
                      Explorar sus cursos
                    </GlassCta>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
