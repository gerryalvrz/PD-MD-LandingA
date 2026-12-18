"use client"

import { useMemo, useState, type CSSProperties } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Globe,
  GraduationCap,
  Library,
  Lock,
  Menu,
  Play,
  User,
} from "lucide-react"
import { GlassCta } from "@/components/ui/glass-cta"
import {
  AcademySectionHeading,
  AcademySectionLabel,
} from "@/components/landing/AcademySection"
import { ACADEMY_ACCOUNT_ACTION } from "@/content/academy"
import type { AcademyCourse } from "@/lib/academy/catalog"
import { ACCENT, T } from "@/lib/landing-theme"
import styles from "./AcademyPreviewSection.module.css"
import v2 from "./AcademyPreviewSectionV2.module.css"

type PreviewTab = "cursos" | "passport" | "biblioteca" | "metaverso"
type PrivacyKey = "profile" | "courses" | "skills" | "contact"

type PreviewModule = {
  title: string
  lessons: string[]
}

const PREVIEW_TABS: ReadonlyArray<{
  id: PreviewTab
  label: string
  icon: typeof BookOpen
}> = [
  { id: "cursos", label: "Cursos", icon: BookOpen },
  { id: "passport", label: "Passport", icon: BadgeCheck },
]

const LANDING_MEDIA_BASE =
  "https://pub-72f28ffa916c4e019feaf9a211abe085.r2.dev/academia"

const BIBLIOTECA_VIDEO = `${LANDING_MEDIA_BASE}/biblioteca-preview-v2.mp4`
const BIBLIOTECA_POSTER = `${LANDING_MEDIA_BASE}/biblioteca-poster-v2.jpg`
const METAVERSO_VIDEO = `${LANDING_MEDIA_BASE}/metaverso-preview.mp4`
const METAVERSO_POSTER = `${LANDING_MEDIA_BASE}/metaverso-poster.jpg`

type ProductMenuTarget = "cursos" | "biblioteca" | "metaverso" | null

const PRODUCT_MENU: ReadonlyArray<{
  label: string
  icon: typeof BookOpen
  target: ProductMenuTarget
}> = [
  { label: "Mis cursos", icon: GraduationCap, target: "cursos" },
  { label: "Biblioteca", icon: Library, target: "biblioteca" },
  { label: "Metaverso", icon: Globe, target: "metaverso" },
  { label: "Perfil", icon: User, target: null },
]

const DEMO_MODULES: PreviewModule[] = [
  {
    title: "Módulo 01 · Nuevo paradigma digital",
    lessons: [
      "La práctica clínica en la era digital",
      "Presencia, encuadre y límites online",
      "Ética y seguridad en entornos digitales",
    ],
  },
  {
    title: "Módulo 02 · Herramientas para la práctica",
    lessons: [
      "Del consultorio a la consulta digital",
      "Organización y seguimiento de sesiones",
      "Comunicación profesional con pacientes",
    ],
  },
  {
    title: "Módulo 03 · De la formación a la práctica",
    lessons: [
      "Integrar la tecnología sin perder el vínculo",
      "Criterios para elegir herramientas",
      "Tu siguiente paso en MotusDAO",
    ],
  },
]

const PRIVACY_OPTIONS: ReadonlyArray<{
  id: PrivacyKey
  label: string
  description: string
}> = [
  {
    id: "profile",
    label: "Perfil público",
    description: "Permite que otros profesionales y pacientes te encuentren.",
  },
  {
    id: "courses",
    label: "Cursos completados",
    description: "Muestra los cursos que ya terminaste.",
  },
  {
    id: "skills",
    label: "Habilidades y logros",
    description: "Comparte tus competencias y reconocimientos.",
  },
  {
    id: "contact",
    label: "Experiencia y contacto",
    description: "Muestra tu trayectoria y datos de contacto.",
  },
]

export function AcademyPreviewSectionV2({
  dark,
  courses,
}: {
  dark: boolean
  courses: AcademyCourse[]
}) {
  const tok = dark ? T.dark : T.light
  const [tab, setTab] = useState<PreviewTab>("cursos")
  const [privacy, setPrivacy] = useState<Record<PrivacyKey, boolean>>({
    profile: true,
    courses: true,
    skills: true,
    contact: false,
  })

  const previewCourse = useMemo(
    () =>
      courses.find((course) =>
        course.modules.some((courseModule) => courseModule.lessons.length > 0),
      ) ?? null,
    [courses],
  )

  const previewModules = useMemo<PreviewModule[]>(() => {
    if (!previewCourse) return DEMO_MODULES
    return previewCourse.modules
      .filter((courseModule) => courseModule.lessons.length > 0)
      .slice(0, 3)
      .map((courseModule) => ({
        title: courseModule.title,
        lessons: courseModule.lessons.slice(0, 4).map((lesson) => lesson.title),
      }))
  }, [previewCourse])

  const previewLessonTitle =
    previewModules.find((courseModule) => courseModule.lessons.length > 0)?.lessons[0] ??
    "Bienvenida a la práctica clínica digital"
  const previewLessonCount = previewModules.reduce(
    (total, courseModule) => total + courseModule.lessons.length,
    0,
  )
  const previewCourseTitle = previewCourse?.title ?? "Práctica clínica digital"
  const previewCourseSummary =
    previewCourse?.summary ??
    "Un curso de ejemplo para ver cómo se organizan los temarios, las lecciones y tu progreso dentro de Academia."
  const previewCourseHref = previewCourse ? `/academia/${previewCourse.slug}` : "/academia"

  const tokens = {
    "--pv-window": dark
      ? "linear-gradient(155deg, #1a1233 0%, #0f0a1f 55%, #1b1030 100%)"
      : "linear-gradient(155deg, #ffffff 0%, #f4efff 100%)",
    "--pv-surface": dark ? "rgba(255, 255, 255, 0.045)" : "rgba(255, 255, 255, 0.72)",
    "--pv-surface-strong": dark ? "rgba(255, 255, 255, 0.075)" : "rgba(255, 255, 255, 0.9)",
    "--pv-border": tok.cardBorder,
    "--pv-t1": tok.t1,
    "--pv-t2": dark ? "rgba(255, 255, 255, 0.68)" : "rgba(14, 10, 26, 0.68)",
    "--pv-t3": tok.t3,
    "--pv-accent": dark ? ACCENT.lilac : ACCENT.deep,
    "--pv-accent-soft": dark ? "rgba(155, 138, 255, 0.14)" : "rgba(110, 86, 207, 0.1)",
    "--pv-shadow": dark
      ? "0 48px 110px -50px rgba(0, 0, 0, 0.85)"
      : "0 42px 90px -52px rgba(110, 86, 207, 0.3)",
  } as CSSProperties

  const productTokens = {
    "--pv-window": "linear-gradient(155deg, #100A1C 0%, #07030D 60%, #120A1D 100%)",
    "--pv-surface": "rgba(255, 255, 255, 0.035)",
    "--pv-surface-strong": "rgba(255, 255, 255, 0.06)",
    "--pv-border": "rgba(255, 255, 255, 0.08)",
    "--pv-t1": "rgba(255, 255, 255, 0.92)",
    "--pv-t2": "rgba(255, 255, 255, 0.62)",
    "--pv-t3": "rgba(255, 255, 255, 0.36)",
    "--pv-accent": "#C9C0FF",
    "--pv-accent-soft": "rgba(155, 138, 255, 0.12)",
    "--pv-shadow": "0 48px 110px -50px rgba(0, 0, 0, 0.85)",
  } as CSSProperties

  const sectionStyle = {
    ...tokens,
    backgroundColor: tok.bgAlt,
    backgroundImage: dark
      ? "radial-gradient(60% 45% at 50% 0%, rgba(155, 138, 255, 0.12), transparent 72%)"
      : "radial-gradient(60% 45% at 50% 0%, rgba(110, 86, 207, 0.08), transparent 72%)",
  } as CSSProperties

  return (
    <section id="vista-previa" className={styles.section} style={sectionStyle}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <AcademySectionLabel>Vista previa</AcademySectionLabel>
          <AcademySectionHeading tok={tok}>Así es Academia por dentro</AcademySectionHeading>
          <p className={styles.lede}>
            Explora un temario, una lección de ejemplo, tu Passport, la Biblioteca y el
            Metaverso. Son datos de ejemplo para que veas cómo funciona; tu progreso y tus
            ajustes reales viven en tu cuenta.
          </p>
        </div>

        <div className={v2.window} style={productTokens}>
          <aside className={v2.sidebar}>
            <div className={v2.brand}>
              <img src="/logo.svg" alt="" width={28} height={28} />
              <span>Academia MotusDAO</span>
            </div>

            <nav className={v2.menu} aria-label="Menú de Academia (vista previa)">
              {PRODUCT_MENU.map((item) => {
                const Icon = item.icon
                const target = item.target
                const isActive =
                  target === "cursos"
                    ? tab === "cursos" || tab === "passport"
                    : target !== null && tab === target
                const content = (
                  <>
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    {item.label}
                  </>
                )
                return target ? (
                  <button
                    key={item.label}
                    type="button"
                    className={`${v2.menuItem} ${v2.menuItemButton} ${
                      isActive ? v2.menuItemActive : ""
                    }`}
                    aria-pressed={isActive}
                    onClick={() => setTab(target)}
                  >
                    {content}
                  </button>
                ) : (
                  <span key={item.label} className={v2.menuItem}>
                    {content}
                  </span>
                )
              })}
            </nav>

            <Link href={ACADEMY_ACCOUNT_ACTION.href} className={v2.loginButton}>
              Iniciar sesión
            </Link>
          </aside>

          <div className={v2.main}>
            <div className={v2.topbar}>
              <span className={v2.hamburger} aria-hidden="true">
                <Menu size={18} strokeWidth={1.8} />
              </span>
              <span className={v2.navLabel}>Navegación</span>
              <span className={v2.badge}>Vista previa</span>
            </div>

            <div className={v2.viewport}>
              <div className={v2.previewHead}>
                <div>
                  <p className={styles.eyebrow}>Academia</p>
                  <h3 className={styles.panelTitle}>Vista previa del producto</h3>
                </div>
                {tab === "cursos" || tab === "passport" ? (
                  <div
                    className={v2.previewTabs}
                    role="group"
                    aria-label="Vistas de Academia"
                  >
                    {PREVIEW_TABS.map((item) => {
                      const Icon = item.icon
                      const active = tab === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          id={`academy-preview-tab-${item.id}`}
                          className={`${v2.previewTab} ${
                            active ? v2.previewTabActive : ""
                          }`}
                          aria-pressed={active}
                          aria-controls={`academy-preview-panel-${item.id}`}
                          onClick={() => setTab(item.id)}
                        >
                          <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                          {item.label}
                        </button>
                      )
                    })}
                  </div>
                ) : null}
              </div>
              {tab === "cursos" ? (
                <div
                  className={styles.panel}
                  id="academy-preview-panel-cursos"
                  role="region"
                  aria-labelledby="academy-preview-tab-cursos"
                >
                  <div className={styles.panelHead}>
                    <div>
                      <p className={styles.eyebrow}>
                        {previewCourse ? "Tus cursos" : "Curso de ejemplo"}
                      </p>
                      <h3 className={styles.panelTitle}>{previewCourseTitle}</h3>
                      <p className={styles.panelCopy}>{previewCourseSummary}</p>
                    </div>
                    <Link href={previewCourseHref} className={styles.smallLink}>
                      Ver curso
                      <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className={styles.coursesGrid}>
                    <div className={styles.syllabusCard}>
                      <div className={styles.miniHead}>
                        <span>Temario</span>
                        <span>
                          {previewModules.length} módulos · {previewLessonCount} lecciones
                        </span>
                      </div>
                      <div className={styles.moduleList}>
                        {previewModules.map((courseModule, moduleIndex) => (
                          <div key={courseModule.title} className={styles.module}>
                            <div className={styles.moduleTitle}>
                              <span className={styles.moduleIndex}>
                                {String(moduleIndex + 1).padStart(2, "0")}
                              </span>
                              <span>{courseModule.title}</span>
                            </div>
                            <ul className={styles.lessonList}>
                              {courseModule.lessons.map((lessonTitle, lessonIndex) => {
                                const isSample = moduleIndex === 0 && lessonIndex === 0
                                return (
                                  <li
                                    key={`${courseModule.title}-${lessonTitle}`}
                                    className={`${styles.lessonRow} ${
                                      isSample ? styles.lessonRowActive : ""
                                    }`}
                                  >
                                    <span className={styles.lessonDot} aria-hidden="true">
                                      {isSample ? (
                                        <Play size={9} fill="currentColor" />
                                      ) : (
                                        <Check size={9} strokeWidth={2} />
                                      )}
                                    </span>
                                    <span>{lessonTitle}</span>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={styles.lessonCard}>
                      <div className={styles.video} aria-hidden="true">
                        <span className={styles.playButton}>
                          <Play size={18} fill="currentColor" />
                        </span>
                        <span className={styles.videoLabel}>Lección de ejemplo</span>
                      </div>
                      <div className={styles.lessonInfo}>
                        <p className={styles.eyebrow}>Contenido de ejemplo</p>
                        <h4 className={styles.lessonTitle}>{previewLessonTitle}</h4>
                        <p className={styles.panelCopy}>
                          Así se ve una lección dentro de Academia. El contenido completo y tu
                          progreso viven en tu cuenta.
                        </p>
                        <div className={styles.progress} aria-hidden="true">
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {tab === "passport" ? (
                <div
                  className={styles.panel}
                  id="academy-preview-panel-passport"
                  role="region"
                  aria-labelledby="academy-preview-tab-passport"
                >
                  <div className={styles.panelHead}>
                    <div>
                      <p className={styles.eyebrow}>Motus Passport</p>
                      <h3 className={styles.panelTitle}>Tu identidad profesional</h3>
                      <p className={styles.panelCopy}>
                        Tus cursos, habilidades y logros en un solo perfil. Tú decides qué
                        compartir.
                      </p>
                    </div>
                    <span className={styles.badge}>Datos de ejemplo</span>
                  </div>

                  <div className={styles.passportGrid}>
                    <div className={styles.profileCard}>
                      <div className={styles.profileTop}>
                        <span className={styles.avatar} aria-hidden="true">
                          AM
                        </span>
                        <div>
                          <h4 className={styles.profileName}>Ana Martínez</h4>
                          <p className={styles.profileMeta}>
                            Psicóloga clínica · Ciudad de México
                          </p>
                        </div>
                        <span className={styles.verified}>
                          <BadgeCheck size={13} strokeWidth={1.8} aria-hidden="true" />
                          Verificado
                        </span>
                      </div>

                      <div className={styles.statRow}>
                        <div>
                          <strong className={styles.statValue}>4</strong>
                          <span className={styles.statLabel}>Cursos</span>
                        </div>
                        <div>
                          <strong className={styles.statValue}>12</strong>
                          <span className={styles.statLabel}>Habilidades</span>
                        </div>
                        <div>
                          <strong className={styles.statValue}>3</strong>
                          <span className={styles.statLabel}>Logros</span>
                        </div>
                      </div>

                      <div className={styles.tagRow}>
                        <span className={styles.tag}>Práctica digital</span>
                        <span className={styles.tag}>Ética clínica</span>
                        <span className={styles.tag}>Terapia online</span>
                      </div>

                      <p className={styles.demoNote}>
                        Datos de ejemplo · Así se vería tu Passport.
                      </p>
                    </div>

                    <div className={styles.privacyCard}>
                      <div className={styles.miniHead}>
                        <span>Privacidad</span>
                        <Lock size={13} strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <div className={styles.privacyList}>
                        {PRIVACY_OPTIONS.map((option) => (
                          <label key={option.id} className={styles.privacyRow}>
                            <span className={styles.privacyText}>
                              <span className={styles.privacyLabel}>{option.label}</span>
                              <span className={styles.privacyDescription}>
                                {option.description}
                              </span>
                            </span>
                            <span className={styles.switchWrap}>
                              <input
                                type="checkbox"
                                className={styles.srOnly}
                                checked={privacy[option.id]}
                                onChange={(event) =>
                                  setPrivacy((current) => ({
                                    ...current,
                                    [option.id]: event.target.checked,
                                  }))
                                }
                              />
                              <span
                                className={`${styles.switch} ${
                                  privacy[option.id] ? styles.switchOn : ""
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </label>
                        ))}
                      </div>
                      <div className={styles.privacyFooter}>
                        <span className={styles.profileLink}>
                          motusdao.org/passport/ana-martinez
                        </span>
                        <Link href={ACADEMY_ACCOUNT_ACTION.href} className={styles.smallLink}>
                          Activar mi Passport
                          <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {tab === "biblioteca" ? (
                <div
                  className={styles.panel}
                  id="academy-preview-panel-biblioteca"
                  role="region"
                  aria-label="Biblioteca"
                >
                  <div className={styles.panelHead}>
                    <div>
                      <p className={styles.eyebrow}>Biblioteca</p>
                      <h3 className={styles.panelTitle}>
                        Un espacio para explorar y aprender
                      </h3>
                      <p className={styles.panelCopy}>
                        Biblioteca MotusDAO reúne recursos, lecturas y espacios de estudio
                        dentro del metaverso.
                      </p>
                    </div>
                    <span className={styles.badge}>Video de ejemplo</span>
                  </div>
                  <div className={v2.mediaFrame}>
                    <video
                      className={v2.mediaVideo}
                      src={BIBLIOTECA_VIDEO}
                      poster={BIBLIOTECA_POSTER}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Vista previa de la Biblioteca de Academia"
                    />
                  </div>
                </div>
              ) : null}

              {tab === "metaverso" ? (
                <div
                  className={styles.panel}
                  id="academy-preview-panel-metaverso"
                  role="region"
                  aria-label="Metaverso"
                >
                  <div className={styles.panelHead}>
                    <div>
                      <p className={styles.eyebrow}>Metaverso</p>
                      <h3 className={styles.panelTitle}>
                        Un campus para encontrarte con otros
                      </h3>
                      <p className={styles.panelCopy}>
                        Recorre el espacio 3D de Academia, comparte con profesionales y
                        participa en eventos y encuentros.
                      </p>
                    </div>
                    <span className={styles.badge}>Video de ejemplo</span>
                  </div>
                  <div className={v2.mediaFrame}>
                    <video
                      className={v2.mediaVideo}
                      src={METAVERSO_VIDEO}
                      poster={METAVERSO_POSTER}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Vista previa del Metaverso de Academia"
                    />
                  </div>
                </div>
              ) : null}

              <div className={v2.footer}>
                <span>
                  Academia MotusDAO · Educación continua. No sustituye tu cédula profesional
                  ni tu juicio clínico.
                </span>
                <span className={v2.footerLinks}>
                  <a
                    href="https://app.motusdao.org/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Términos
                  </a>
                  <a
                    href="https://app.motusdao.org/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacidad
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sectionCta}>
          <p>
            Esta vista previa usa datos de ejemplo. Para guardar tu avance, configurar tu
            privacidad y acceder a las funciones reales, entra a tu cuenta.
          </p>
          <GlassCta href={ACADEMY_ACCOUNT_ACTION.href} dark={dark} small>
            Entrar a mi cuenta
          </GlassCta>
        </div>
      </div>
    </section>
  )
}
