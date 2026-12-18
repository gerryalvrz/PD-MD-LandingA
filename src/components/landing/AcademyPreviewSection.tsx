"use client"

import { useMemo, useState, type CSSProperties } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Lock,
  Play,
  ShieldCheck,
  Stethoscope,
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

type PreviewTab = "cursos" | "passport" | "portal"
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
  { id: "portal", label: "Portal Clínico", icon: Stethoscope },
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

const DEMO_PATIENTS = [
  {
    initials: "LM",
    name: "Laura M.",
    note: "Seguimiento · sesión 04",
    time: "10:00",
  },
  {
    initials: "JR",
    name: "Jorge R.",
    note: "Primera consulta",
    time: "12:30",
  },
  {
    initials: "CS",
    name: "Carla S.",
    note: "Revisión de notas",
    time: "16:00",
  },
]

export function AcademyPreviewSection({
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
            Explora un temario, una lección de ejemplo, tu Passport y el Portal Clínico. Son
            datos de ejemplo para que veas cómo funciona; tu progreso y tus ajustes reales
            viven en tu cuenta.
          </p>
        </div>

        <div className={styles.window}>
          <div className={styles.chrome}>
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.chromeTitle}>Academia · vista previa</span>
            <span className={styles.badge}>Datos de ejemplo</span>
          </div>

          <div className={styles.body}>
            <aside className={styles.sidebar}>
              <div className={styles.sidebarBrand}>
                <img src="/logo.svg" alt="" width={26} height={26} />
                <span>Academia</span>
              </div>

              <div className={styles.tabList} role="group" aria-label="Vistas de Academia">
                {PREVIEW_TABS.map((item) => {
                  const Icon = item.icon
                  const active = tab === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      id={`academy-preview-tab-${item.id}`}
                      className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                      aria-pressed={active}
                      aria-controls={`academy-preview-panel-${item.id}`}
                      onClick={() => setTab(item.id)}
                    >
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div className={styles.sidebarNote}>
                <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Tus datos y ajustes reales se guardan en tu cuenta.</span>
              </div>
            </aside>

            <div className={styles.viewport}>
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

              {tab === "portal" ? (
                <div
                  className={styles.panel}
                  id="academy-preview-panel-portal"
                  role="region"
                  aria-labelledby="academy-preview-tab-portal"
                >
                  <div className={styles.panelHead}>
                    <div>
                      <p className={styles.eyebrow}>Portal Clínico</p>
                      <h3 className={styles.panelTitle}>
                        Tu práctica, con herramientas profesionales
                      </h3>
                      <p className={styles.panelCopy}>
                        Una vista de cómo se opera tu práctica dentro de MotusDAO. El acceso
                        real requiere Validación humana, aprobación e invitación.
                      </p>
                    </div>
                    <span className={styles.badge}>Datos ficticios</span>
                  </div>

                  <div className={styles.portalGrid}>
                    <div className={styles.portalDashboard}>
                      <div className={styles.portalStats}>
                        <div className={styles.statCard}>
                          <strong>8</strong>
                          <span>Pacientes activos</span>
                        </div>
                        <div className={styles.statCard}>
                          <strong>14</strong>
                          <span>Sesiones esta semana</span>
                        </div>
                        <div className={styles.statCard}>
                          <strong>3</strong>
                          <span>Notas por revisar</span>
                        </div>
                      </div>

                      <div className={styles.patientList}>
                        <div className={styles.miniHead}>
                          <span>Agenda de ejemplo</span>
                          <span>Hoy</span>
                        </div>
                        {DEMO_PATIENTS.map((patient) => (
                          <div key={patient.name} className={styles.patientRow}>
                            <span className={styles.patientAvatar} aria-hidden="true">
                              {patient.initials}
                            </span>
                            <span>
                              <span className={styles.patientName}>{patient.name}</span>
                              <span className={styles.patientNote}>{patient.note}</span>
                            </span>
                            <span className={styles.patientTime}>{patient.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={styles.requirementCard}>
                      <div className={styles.miniHead}>
                        <span>Requisitos</span>
                        <ShieldCheck size={13} strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <ul className={styles.requirementList}>
                        <li>
                          <Check size={13} strokeWidth={2} aria-hidden="true" />
                          Validación humana
                        </li>
                        <li>
                          <Check size={13} strokeWidth={2} aria-hidden="true" />
                          Aprobación
                        </li>
                        <li>
                          <Check size={13} strokeWidth={2} aria-hidden="true" />
                          Invitación activa
                        </li>
                        <li>
                          <Check size={13} strokeWidth={2} aria-hidden="true" />
                          Cédula profesional o equivalente
                        </li>
                        <li>
                          <Check size={13} strokeWidth={2} aria-hidden="true" />
                          Aceptación del Código Ético
                        </li>
                      </ul>
                      <p>
                        No hay compra pública directa. El Portal se abre bajo invitación
                        después de la revisión.
                      </p>
                      <a
                        href="https://app.motusdao.org/academia/05-portal-clinico"
                        className={styles.smallLink}
                      >
                        Conocer requisitos
                        <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <p className={styles.fictionNote}>
                    Demostración con datos ficticios. No contiene información de pacientes
                    reales.
                  </p>
                </div>
              ) : null}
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
