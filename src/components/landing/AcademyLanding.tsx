"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  Sparkles,
  UserRound,
} from "lucide-react"
import { GlassCta } from "@/components/ui/glass-cta"
import { GlassEffect, GlassFilter } from "@/components/ui/liquid-glass"
import { AcademyHeroVisual } from "@/components/landing/AcademyHeroVisual"
import {
  ACADEMY_ACCOUNT_ACTION,
  ACADEMY_FAQS,
  ACADEMY_FINAL,
  ACADEMY_FOOTER,
  ACADEMY_HERO_ACTIONS,
  ACADEMY_LIMITS,
  ACADEMY_META,
  ACADEMY_NAV,
  ACADEMY_STEPS,
  ACADEMY_TRUST,
} from "@/content/academy"
import {
  courseDifficultyLabel,
  courseDurationLabel,
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  type AcademyCourse,
} from "@/lib/academy/catalog"
import { useLandingAnalytics } from "@/components/landing/useLandingAnalytics"
import { ACCENT, T, type Tok } from "@/lib/landing-theme"
import { trackCta } from "@/lib/track-cta"

const fadeUp = {
  hidden: { opacity: 1, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const onChange = () => setIsMobile(media.matches)
    onChange()
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [breakpoint])

  return isMobile
}

function SectionLabel({ children, color = ACCENT.iris }: { children: React.ReactNode; color?: string }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-inter)",
        fontSize: 12,
        fontWeight: 500,
        color,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  )
}

function SectionHeading({ children, tok }: { children: React.ReactNode; tok: Tok }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-jura)",
        fontWeight: 700,
        fontSize: "clamp(28px, 4vw, 44px)",
        color: tok.t1,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
      }}
    >
      {children}
    </h2>
  )
}

function ThemeToggle({
  dark,
  tok,
  onToggle,
}: {
  dark: boolean
  tok: Tok
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      aria-label="Cambiar tema"
      style={{
        background: tok.toggleTrack,
        border: "none",
        borderRadius: 20,
        width: 44,
        height: 44,
        cursor: "pointer",
        position: "relative",
        padding: 0,
        flexShrink: 0,
      }}
    >
      <motion.div
        animate={{ x: dark ? 2 : 22 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        style={{
          position: "absolute",
          top: 13,
          left: 0,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: ACCENT.iris,
        }}
      />
    </button>
  )
}

function Nav({
  dark,
  onToggle,
  onCta,
}: {
  dark: boolean
  onToggle: () => void
  onCta: () => void
}) {
  const tok = dark ? T.dark : T.light
  const isMobile = useIsMobile()
  const linkStyle: React.CSSProperties = {
    fontFamily: "var(--font-inter)",
    fontSize: 13,
    fontWeight: 500,
    color: tok.t2,
    textDecoration: "none",
  }

  return (
    <nav
      style={{
        position: "fixed",
        top: "max(8px, env(safe-area-inset-top, 0px))",
        left: 0,
        right: 0,
        zIndex: 100,
        padding: isMobile ? "0 10px" : "0 clamp(12px, 3vw, 24px)",
      }}
    >
      <GlassEffect
        className="h-14 w-full rounded-2xl px-4 md:px-6"
        style={{
          background: dark
            ? "linear-gradient(135deg, rgba(16, 10, 30, 0.36), rgba(38, 16, 58, 0.30))"
            : "linear-gradient(135deg, rgba(255, 255, 255, 0.36), rgba(245, 238, 255, 0.30))",
        }}
      >
        <div
          style={{
            display: "flex",
            height: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            gap: isMobile ? 10 : 16,
            padding: isMobile ? "0 8px" : "0 clamp(8px, 2vw, 18px)",
          }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <img
              src="/logo.svg"
              alt="MotusDAO Academia"
              style={{ width: 28, height: 28, borderRadius: 8, objectFit: "cover", flexShrink: 0 }}
            />
            <span
              style={{
                fontFamily: "var(--font-jura)",
                fontWeight: 700,
                fontSize: isMobile ? 15 : 17,
                color: tok.t1,
                letterSpacing: "-0.01em",
                display: isMobile ? "none" : "inline",
              }}
            >
              Academia
            </span>
          </Link>

          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              {ACADEMY_NAV.map((item) => (
                <a key={item.href} href={item.href} style={linkStyle}>
                  {item.label}
                </a>
              ))}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 10 : 16 }}>
            <ThemeToggle dark={dark} tok={tok} onToggle={onToggle} />
            <GlassCta small href={ACADEMY_ACCOUNT_ACTION.href} onClick={onCta} dark={dark}>
              {ACADEMY_ACCOUNT_ACTION.label}
            </GlassCta>
          </div>
        </div>
      </GlassEffect>
    </nav>
  )
}

function Hero({
  dark,
  onPrimary,
}: {
  dark: boolean
  onPrimary: () => void
}) {
  const tok = dark ? T.dark : T.light
  const isMobile = useIsMobile()
  const titleLines = ACADEMY_META.headline
    .split(". ")
    .map((part, index, parts) => (index < parts.length - 1 ? `${part}.` : part))

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile
          ? "clamp(112px, 22vh, 160px) 20px 56px"
          : "clamp(132px, 20vh, 220px) clamp(24px, 6vw, 96px) clamp(72px, 10vh, 120px)",
        background: tok.bg,
        overflow: "hidden",
      }}
    >
      <AcademyHeroVisual dark={dark} />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <motion.h1
          variants={fadeUp}
          style={{
            margin: 0,
            maxWidth: 980,
            fontFamily: "var(--font-jura)",
            fontWeight: 700,
            fontSize: isMobile ? "clamp(36px, 11vw, 54px)" : "clamp(48px, 7vw, 92px)",
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
            color: tok.t1,
          }}
        >
          {titleLines.map((line) => (
            <span key={line} style={{ display: "block" }}>
              {line}
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          style={{
            margin: isMobile ? "22px 0 0" : "26px 0 0",
            maxWidth: 560,
            fontFamily: "var(--font-inter)",
            fontSize: isMobile ? 16 : "clamp(17px, 1.5vw, 20px)",
            lineHeight: 1.6,
            color: dark ? "rgba(255,255,255,0.72)" : "rgba(14,10,26,0.68)",
            fontWeight: 400,
          }}
        >
          {ACADEMY_META.lede}
        </motion.p>

        <motion.div
          variants={fadeUp}
          style={{
            marginTop: isMobile ? 34 : 44,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            width: isMobile ? "100%" : "auto",
            pointerEvents: "auto",
          }}
        >
          <GlassCta
            href={ACADEMY_HERO_ACTIONS.primary.href}
            onClick={onPrimary}
            full={isMobile}
            dark={dark}
          >
            {ACADEMY_HERO_ACTIONS.primary.label}
          </GlassCta>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              lineHeight: 1.5,
              letterSpacing: "0.01em",
              color: dark ? "rgba(255,255,255,0.54)" : "rgba(14,10,26,0.56)",
            }}
          >
            {ACADEMY_META.heroSecondary}
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

function TrustBar({ dark }: { dark: boolean }) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      aria-label="Por qué Academia"
      style={{
        background: tok.bgAlt,
        borderTop: `1px solid ${tok.cardBorder}`,
        borderBottom: `1px solid ${tok.cardBorder}`,
        padding: "clamp(40px, 6vh, 64px) clamp(20px, 5vw, 72px)",
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 14,
        }}
      >
        {ACADEMY_TRUST.map((item) => (
          <div
            key={item.title}
            style={{
              padding: 20,
              borderRadius: 16,
              background: tok.card,
              border: `1px solid ${tok.cardBorder}`,
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-jura)",
                fontWeight: 700,
                fontSize: 18,
                color: tok.t1,
                marginBottom: 6,
              }}
            >
              {item.title}
            </h3>
            <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.55, color: tok.t2 }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CourseCard({
  dark,
  course,
  index,
  onOpen,
}: {
  dark: boolean
  course: AcademyCourse
  index: number
  onOpen: () => void
}) {
  const tok = dark ? T.dark : T.light
  const lessonCount = courseLessonCount(course)
  const duration = courseDurationLabel(course)
  const difficulty = courseDifficultyLabel(course.difficulty)
  const price = coursePriceLabel(course)
  const priceSuffix = coursePriceSuffix(course)
  const visibleModules = course.modules.slice(0, 4)
  const extraModules = Math.max(0, course.modules.length - visibleModules.length)

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: 20,
        overflow: "hidden",
        background: tok.card,
        border: `1px solid ${tok.cardBorder}`,
        height: "100%",
      }}
    >
      <div
        role="img"
        aria-label={course.title}
        style={{
          minHeight: 148,
          background: course.imageUrl
            ? `linear-gradient(180deg, rgba(14,10,26,0.06), rgba(14,10,26,0.36)), url(${course.imageUrl}) center/cover no-repeat`
            : "linear-gradient(135deg, rgba(110,86,207,0.32), rgba(236,72,153,0.18))",
          display: "flex",
          alignItems: "flex-end",
          padding: 18,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(14,10,26,0.58)",
            border: "1px solid rgba(255,255,255,0.16)",
            color: "#F5E8FF",
            fontFamily: "var(--font-inter)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          Curso individual
        </span>
      </div>

      <div style={{ padding: 22, display: "flex", flexDirection: "column", flex: 1 }}>
        <h3
          style={{
            fontFamily: "var(--font-jura)",
            fontWeight: 700,
            fontSize: 24,
            lineHeight: 1.18,
            color: tok.t1,
            letterSpacing: "-0.01em",
            marginBottom: 10,
          }}
        >
          {course.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 14,
            lineHeight: 1.6,
            color: tok.t2,
            marginBottom: 16,
          }}
        >
          {course.summary}
        </p>

        {course.instructor && (
          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              color: tok.t3,
              marginBottom: 14,
            }}
          >
            <UserRound className="h-4 w-4" aria-hidden />
            {course.instructor}
          </p>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px 16px",
            paddingTop: 14,
            borderTop: `1px solid ${tok.cardBorder}`,
            marginBottom: 16,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: 4,
              fontFamily: "var(--font-jura)",
              fontWeight: 700,
              fontSize: 24,
              color: tok.t1,
            }}
          >
            {price}
            {priceSuffix ? (
              <span style={{ fontFamily: "var(--font-inter)", fontSize: 12, fontWeight: 500, color: tok.t3 }}>
                {priceSuffix}
              </span>
            ) : null}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              color: tok.t2,
            }}
          >
            <BookOpen className="h-4 w-4" aria-hidden />
            {lessonCount} {lessonCount === 1 ? "lección" : "lecciones"}
          </span>
          {duration ? (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "var(--font-inter)",
                fontSize: 13,
                color: tok.t2,
              }}
            >
              <Clock className="h-4 w-4" aria-hidden />
              {duration}
            </span>
          ) : null}
          {difficulty ? (
            <span style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: tok.t3 }}>{difficulty}</span>
          ) : null}
        </div>

        <div style={{ marginBottom: 20, flex: 1 }}>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 11,
              fontWeight: 600,
              color: tok.t3,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Temario
          </p>
          {visibleModules.length > 0 ? (
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 7 }}>
              {visibleModules.map((courseModule) => (
                <li
                  key={courseModule.id}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                    fontFamily: "var(--font-inter)",
                    fontSize: 13,
                    lineHeight: 1.45,
                    color: tok.t2,
                  }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: ACCENT.iris }}
                    aria-hidden
                  />
                  <span>{courseModule.title}</span>
                </li>
              ))}
              {extraModules > 0 ? (
                <li style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: tok.t3 }}>
                  +{extraModules} {extraModules === 1 ? "módulo" : "módulos"} más
                </li>
              ) : null}
            </ul>
          ) : (
            <p style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: tok.t3 }}>
              El temario se muestra en el detalle del curso.
            </p>
          )}
        </div>

        <GlassCta href={`/academia/${course.slug}`} onClick={onOpen} full dark={dark}>
          Ver curso y comprar
        </GlassCta>
      </div>
    </motion.article>
  )
}

function CatalogSection({
  dark,
  courses,
  catalogError,
  onCourseOpen,
}: {
  dark: boolean
  courses: AcademyCourse[]
  catalogError: boolean
  onCourseOpen: (course: AcademyCourse) => void
}) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      id="catalogo"
      style={{
        background: tok.bg,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ maxWidth: 720, marginBottom: 30 }}>
          <SectionLabel>Catálogo</SectionLabel>
          <SectionHeading tok={tok}>Cursos individuales publicados.</SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 15,
              lineHeight: 1.65,
              color: tok.t2,
              marginTop: 14,
            }}
          >
            Cada tarjeta muestra datos publicados en el Hub: temario, precio y duración. Abre un curso para ver
            el detalle completo y comprarlo.
          </p>
        </div>

        {catalogError ? (
          <div
            role="status"
            style={{
              borderRadius: 18,
              border: `1px solid ${tok.cardBorder}`,
              background: tok.card,
              padding: 28,
              maxWidth: 720,
            }}
          >
            <h3 style={{ fontFamily: "var(--font-jura)", fontWeight: 700, fontSize: 22, color: tok.t1 }}>
              El catálogo no está disponible en este momento.
            </h3>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: 14,
                lineHeight: 1.6,
                color: tok.t2,
                margin: "10px 0 18px",
              }}
            >
              Puedes consultarlo directamente en Academia. No mostramos cursos ni precios hasta confirmar el
              catálogo vigente.
            </p>
            <GlassCta href="/academia" dark={dark}>
              Abrir Academia
            </GlassCta>
          </div>
        ) : courses.length === 0 ? (
          <div
            role="status"
            style={{
              borderRadius: 18,
              border: `1px solid ${tok.cardBorder}`,
              background: tok.card,
              padding: 28,
              maxWidth: 720,
            }}
          >
            <h3 style={{ fontFamily: "var(--font-jura)", fontWeight: 700, fontSize: 22, color: tok.t1 }}>
              Todavía no hay cursos individuales publicados.
            </h3>
            <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.6, color: tok.t2, marginTop: 10 }}>
              Vuelve pronto o consulta Academia para ver el catálogo actualizado.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: 18,
              alignItems: "stretch",
            }}
          >
            {courses.map((course, index) => (
              <CourseCard
                key={course.id}
                dark={dark}
                course={course}
                index={index}
                onOpen={() => onCourseOpen(course)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function StepsSection({ dark }: { dark: boolean }) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      id="como-funciona"
      style={{
        background: tok.bgAlt,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ maxWidth: 720, marginBottom: 30 }}>
          <SectionLabel>{ACADEMY_STEPS.label}</SectionLabel>
          <SectionHeading tok={tok}>{ACADEMY_STEPS.heading}</SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 15,
              lineHeight: 1.65,
              color: tok.t2,
              marginTop: 14,
            }}
          >
            {ACADEMY_STEPS.lede}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: 16,
          }}
        >
          {ACADEMY_STEPS.steps.map((step, index) => (
            <div
              key={step.title}
              style={{
                padding: 22,
                borderRadius: 18,
                background: tok.card,
                border: `1px solid ${tok.cardBorder}`,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: ACCENT.wash,
                  border: `1px solid ${ACCENT.border}`,
                  color: ACCENT.lilac,
                  fontFamily: "var(--font-jura)",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 14,
                }}
              >
                {index + 1}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-jura)",
                  fontWeight: 700,
                  fontSize: 20,
                  color: tok.t1,
                  marginBottom: 8,
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.6, color: tok.t2 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 26,
            padding: "18px 20px",
            borderRadius: 16,
            border: `1px solid ${tok.cardBorder}`,
            background: tok.card,
            display: "grid",
            gap: 8,
          }}
        >
          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--font-inter)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: ACCENT.iris,
            }}
          >
            <CreditCard className="h-4 w-4" aria-hidden />
            Compra y acceso
          </p>
          {ACADEMY_LIMITS.map((limit) => (
            <p key={limit} style={{ fontFamily: "var(--font-inter)", fontSize: 13, lineHeight: 1.55, color: tok.t3 }}>
              {limit}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection({ dark }: { dark: boolean }) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      id="preguntas"
      style={{
        background: tok.bg,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Preguntas frecuentes</SectionLabel>
        <SectionHeading tok={tok}>Antes de comprar.</SectionHeading>
        <div style={{ marginTop: 28, display: "grid", gap: 10 }}>
          {ACADEMY_FAQS.map((item) => (
            <div
              key={item.question}
              style={{
                background: tok.card,
                border: `1px solid ${tok.cardBorder}`,
                borderRadius: 14,
                padding: "16px 18px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-jura)",
                  fontWeight: 700,
                  fontSize: 17,
                  lineHeight: 1.3,
                  color: tok.t1,
                  marginBottom: 6,
                }}
              >
                {item.question}
              </h3>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.6, color: tok.t2 }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta({
  dark,
  onCatalog,
  onAcademy,
}: {
  dark: boolean
  onCatalog: () => void
  onAcademy: () => void
}) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      style={{
        background: dark ? "#0e0a1a" : "#f0ecf9",
        padding: "clamp(56px, 8vh, 88px) clamp(24px, 6vw, 120px) clamp(48px, 6vh, 72px)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      <div style={{ position: "relative", zIndex: 2, maxWidth: 640, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--font-jura)",
            fontWeight: 700,
            fontSize: "clamp(26px, 4.2vw, 44px)",
            color: tok.t1,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}
        >
          {ACADEMY_FINAL.heading}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "clamp(15px, 1.5vw, 17px)",
            color: tok.t2,
            lineHeight: 1.65,
            marginBottom: 28,
          }}
        >
          {ACADEMY_FINAL.lede}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
          <GlassCta href={ACADEMY_FINAL.primary.href} onClick={onCatalog} dark={dark}>
            {ACADEMY_FINAL.primary.label}
          </GlassCta>
          <GlassCta href={ACADEMY_FINAL.secondary.href} onClick={onAcademy} variant="outline" dark={dark}>
            {ACADEMY_FINAL.secondary.label}
          </GlassCta>
        </div>
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 12,
            color: tok.t3,
            marginTop: 18,
          }}
        >
          {ACADEMY_FINAL.micro}
        </p>
      </div>
    </section>
  )
}

function Footer({ dark }: { dark: boolean }) {
  const tok = dark ? T.dark : T.light

  return (
    <footer
      style={{
        background: tok.bgAlt,
        borderTop: `1px solid ${tok.cardBorder}`,
        padding: "clamp(40px, 6vh, 64px) clamp(20px, 5vw, 72px) 28px",
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          gap: 28,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <img src="/logo.svg" alt="" width={24} height={24} style={{ borderRadius: 6 }} />
            <span style={{ fontFamily: "var(--font-jura)", fontWeight: 700, fontSize: 18, color: tok.t1 }}>
              {ACADEMY_FOOTER.brand}
            </span>
          </div>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: tok.t2 }}>
            {ACADEMY_FOOTER.tagline}
          </p>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: tok.t3, marginTop: 12 }}>
            {ACADEMY_META.footerBrand}
          </p>
        </div>

        {ACADEMY_FOOTER.columns.map((column) => (
          <div key={column.label}>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.10em",
                textTransform: "uppercase",
                color: ACCENT.iris,
                marginBottom: 12,
              }}
            >
              {column.label}
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 9 }}>
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: 13,
                        color: tok.t2,
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: 13,
                        color: tok.t2,
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: ACCENT.iris,
              marginBottom: 12,
            }}
          >
            Redes
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px" }}>
            {ACADEMY_FOOTER.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: 13,
                  color: tok.t2,
                  textDecoration: "none",
                }}
              >
                {social.label}
              </a>
            ))}
          </div>
          <a
            href="mailto:contact@motusdao.org"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              color: tok.t2,
              textDecoration: "none",
              marginTop: 18,
            }}
          >
            contact@motusdao.org
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>

      <p
        style={{
          maxWidth: 1080,
          margin: "28px auto 0",
          paddingTop: 18,
          borderTop: `1px solid ${tok.cardBorder}`,
          fontFamily: "var(--font-inter)",
          fontSize: 12,
          color: tok.t3,
        }}
      >
        {ACADEMY_META.footerLegal}
      </p>
    </footer>
  )
}

export default function AcademyLanding({
  courses,
  catalogError,
}: {
  courses: AcademyCourse[]
  catalogError: boolean
}) {
  const [dark, setDark] = useState(true)
  const { onTrack } = useLandingAnalytics()

  useEffect(() => {
    document.documentElement.dataset.landingTheme = dark ? "dark" : "light"
  }, [dark])

  const trackNavigation = (
    label: string,
    location: string,
    href: string,
    action: string,
  ) => {
    trackCta(label, { location, href })
    onTrack("cta_click", { section: location, ctaLabel: label, href, action, intent: "lead" })
  }

  return (
    <div
      style={{
        background: dark ? T.dark.bg : T.light.bg,
        transition: "background 0.35s ease",
        minHeight: "100vh",
      }}
    >
      <style>{`a:focus-visible, button:focus-visible { outline: 3px solid ${ACCENT.iris}; outline-offset: 4px; } @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`}</style>
      <GlassFilter />
      <Nav
        dark={dark}
        onToggle={() => setDark((d) => !d)}
        onCta={() =>
          trackNavigation(
            ACADEMY_ACCOUNT_ACTION.label,
            "nav",
            ACADEMY_ACCOUNT_ACTION.href,
            "account_nav_click",
          )
        }
      />
      <main>
        <Hero
          dark={dark}
          onPrimary={() =>
            trackNavigation(
              ACADEMY_HERO_ACTIONS.primary.label,
              "hero",
              ACADEMY_HERO_ACTIONS.primary.href,
              "catalog_scroll",
            )
          }
        />
        <TrustBar dark={dark} />
        <CatalogSection
          dark={dark}
          courses={courses}
          catalogError={catalogError}
          onCourseOpen={(course) =>
            trackNavigation("Ver curso y comprar", "catalogo", `/academia/${course.slug}`, "course_open")
          }
        />
        <StepsSection dark={dark} />
        <FaqSection dark={dark} />
        <FinalCta
          dark={dark}
          onCatalog={() =>
            trackNavigation(
              ACADEMY_FINAL.primary.label,
              "final",
              ACADEMY_FINAL.primary.href,
              "catalog_scroll",
            )
          }
          onAcademy={() =>
            trackNavigation(
              ACADEMY_FINAL.secondary.label,
              "final",
              ACADEMY_FINAL.secondary.href,
              "academy_catalog_click",
            )
          }
        />
      </main>
      <Footer dark={dark} />
    </div>
  )
}
