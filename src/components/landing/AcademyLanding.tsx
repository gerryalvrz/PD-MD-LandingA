"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { GlassCta } from "@/components/ui/glass-cta"
import { GlassEffect, GlassFilter } from "@/components/ui/liquid-glass"
import { AcademyHeroVisual } from "@/components/landing/AcademyHeroVisual"
import { AcademyPreviewSectionV2 } from "@/components/landing/AcademyPreviewSectionV2"
import { MotusHubSection } from "@/components/landing/MotusHubSection"
import {
  AcademySectionHeading as SectionHeading,
} from "@/components/landing/AcademySection"
import { LearningExperienceSection } from "@/components/landing/LearningExperienceSection"
import { MediaSlot } from "@/components/landing/MediaSlot"
import { OpenClassesSection } from "@/components/landing/OpenClassesSection"
import { TeachersSection } from "@/components/landing/TeachersSection"
import { TrustCommunitySection } from "@/components/landing/TrustCommunitySection"
import {
  ACADEMY_ACCOUNT_ACTION,
  ACADEMY_FAQS,
  ACADEMY_FOOTER,
  ACADEMY_HERO_ACTIONS,
  ACADEMY_META,
  ACADEMY_NAV,
} from "@/content/academy"
import { courseCoverSrc } from "@/lib/academy/course-covers"
import {
  courseDurationLabel,
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  type AcademyCourse,
} from "@/lib/academy/catalog"
import { useLandingAnalytics } from "@/components/landing/useLandingAnalytics"
import { ACCENT, T, glassCtaStyle, type Tok } from "@/lib/landing-theme"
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
  const heroCtaStyle: React.CSSProperties = {
    ...glassCtaStyle({ dark, variant: "outline" }),
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    padding: isMobile ? "12px 24px" : "13px 30px",
    border: `1px solid ${dark ? "rgba(255,255,255,0.20)" : "rgba(14,10,26,0.14)"}`,
    backgroundColor: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.50)",
    backgroundImage: dark
      ? "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 100%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.80) 0%, rgba(255,255,255,0.35) 100%)",
    boxShadow: dark
      ? "inset 0 1px 0 rgba(255,255,255,0.18), 0 10px 24px rgba(0,0,0,0.16)"
      : "inset 0 1px 0 rgba(255,255,255,0.9), 0 10px 24px rgba(14,10,26,0.08)",
    color: dark ? "rgba(255,255,255,0.92)" : "rgba(14,10,26,0.90)",
    fontSize: 14,
    fontWeight: 500,
  }

  return (
    <section
      style={{
        position: "relative",
        minHeight: isMobile ? "max(100svh, 680px)" : "max(100svh, 760px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: isMobile
          ? "clamp(72px, calc(15vh - 20px), 104px) 20px 0"
          : "clamp(84px, calc(14vh - 20px), 128px) clamp(24px, 6vw, 96px) 0",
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
            margin: isMobile ? "-12px 0 12px" : "-20px 0 20px",
            maxWidth: 1060,
            fontFamily: "var(--font-jura)",
            fontWeight: 700,
            fontSize: isMobile ? "clamp(26px, 7.5vw, 36px)" : "clamp(34px, 4.4vw, 60px)",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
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
            margin: isMobile ? "18px 0 0" : "22px 0 0",
            maxWidth: 560,
            fontFamily: "var(--font-inter)",
            fontSize: isMobile ? 15.5 : "clamp(16px, 1.35vw, 18px)",
            lineHeight: 1.6,
            color: dark ? "rgba(255,255,255,0.78)" : "rgba(14,10,26,0.72)",
            fontWeight: 400,
          }}
        >
          {ACADEMY_META.lede}
        </motion.p>

        <motion.div
          variants={fadeUp}
          style={{
            marginTop: isMobile ? 28 : 34,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            width: isMobile ? "100%" : "auto",
            pointerEvents: "auto",
          }}
        >
          <motion.a
            href={ACADEMY_HERO_ACTIONS.primary.href}
            onClick={onPrimary}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            style={{ ...heroCtaStyle, width: isMobile ? "100%" : undefined }}
          >
            {ACADEMY_HERO_ACTIONS.primary.label}
          </motion.a>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              lineHeight: 1.5,
              letterSpacing: "0.01em",
              color: dark ? "rgba(255,255,255,0.60)" : "rgba(14,10,26,0.58)",
            }}
          >
            {ACADEMY_META.heroSecondary}
          </p>
        </motion.div>
      </motion.div>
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
  const price = coursePriceLabel(course)
  const priceSuffix = coursePriceSuffix(course)
  const meta = ["Online", duration, `${lessonCount} ${lessonCount === 1 ? "lección" : "lecciones"}`]
    .filter(Boolean)
    .join(" · ")

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <MediaSlot
        dark={dark}
        src={courseCoverSrc(course)}
        alt={`Portada de ${course.title}`}
        ratio="4 / 3"
        loading="lazy"
        hoverZoom
      />

      <div style={{ paddingTop: 18, display: "flex", flexDirection: "column", flex: 1 }}>
        <h3
          style={{
            fontFamily: "var(--font-jura)",
            fontWeight: 700,
            fontSize: 22,
            lineHeight: 1.2,
            color: tok.t1,
            letterSpacing: "-0.01em",
            marginBottom: 10,
          }}
        >
          {course.title}
        </h3>

        {course.summary ? (
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 14,
              lineHeight: 1.6,
              color: tok.t2,
              marginBottom: 14,
            }}
          >
            {course.summary}
          </p>
        ) : null}

        {course.instructor ? (
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              lineHeight: 1.45,
              color: tok.t2,
              marginBottom: 8,
            }}
          >
            {course.instructor}
          </p>
        ) : null}

        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 13,
            lineHeight: 1.45,
            color: tok.t3,
          }}
        >
          {meta}
        </p>

        <div
          style={{
            marginTop: "auto",
            paddingTop: 18,
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 16,
            borderTop: `1px solid ${tok.cardBorder}`,
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "baseline", gap: 5 }}>
            <span
              style={{
                fontFamily: "var(--font-jura)",
                fontWeight: 700,
                fontSize: 22,
                color: tok.t1,
              }}
            >
              {price}
            </span>
            {priceSuffix ? (
              <span style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: tok.t3 }}>
                {priceSuffix}
              </span>
            ) : null}
          </span>

          <Link
            href={`/academia/${course.slug}`}
            onClick={onOpen}
            aria-label={`Ver curso: ${course.title}`}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 13,
              fontWeight: 500,
              color: tok.t1,
              textDecoration: "none",
              borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.26)" : "rgba(14,10,26,0.26)"}`,
              paddingBottom: 3,
              whiteSpace: "nowrap",
            }}
          >
            Ver curso
          </Link>
        </div>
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
        <div style={{ maxWidth: 760, marginBottom: 38 }}>
          <SectionHeading tok={tok}>Explora nuestros cursos</SectionHeading>
        </div>

        {catalogError ? (
          <p
            role="status"
            style={{ fontFamily: "var(--font-inter)", fontSize: 15, lineHeight: 1.65, color: tok.t2, maxWidth: 720 }}
          >
            El catálogo no está disponible en este momento. Puedes consultarlo directamente en{" "}
            <Link href="/academia" style={{ color: tok.t1 }}>
              Academia
            </Link>
            .
          </p>
        ) : courses.length === 0 ? (
          <p
            role="status"
            style={{ fontFamily: "var(--font-inter)", fontSize: 15, lineHeight: 1.65, color: tok.t2, maxWidth: 720 }}
          >
            Todavía no hay cursos individuales publicados. Vuelve pronto o consulta el catálogo actualizado en
            Academia.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
      <style>{`
        .academy-faq summary { list-style: none; }
        .academy-faq summary::-webkit-details-marker { display: none; }
        .academy-faq summary::after { content: "+"; margin-left: 16px; flex-shrink: 0; font-family: var(--font-inter); font-size: 18px; font-weight: 400; line-height: 1; color: ${tok.t3}; }
        .academy-faq[open] summary::after { content: "−"; }
      `}</style>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionHeading tok={tok}>Preguntas frecuentes</SectionHeading>
        <div style={{ marginTop: 28, borderBottom: `1px solid ${tok.cardBorder}` }}>
          {ACADEMY_FAQS.map((item) => (
            <details
              key={item.question}
              className="academy-faq"
              style={{ borderTop: `1px solid ${tok.cardBorder}` }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 20,
                  padding: "18px 0",
                  fontFamily: "var(--font-jura)",
                  fontWeight: 700,
                  fontSize: "clamp(17px, 2vw, 20px)",
                  lineHeight: 1.3,
                  color: tok.t1,
                }}
              >
                {item.question}
              </summary>
              <p
                style={{
                  padding: "0 0 20px",
                  maxWidth: 720,
                  fontFamily: "var(--font-inter)",
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: tok.t2,
                }}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>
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
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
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
          <p style={{ fontFamily: "var(--font-inter)", fontSize: 13, lineHeight: 1.55, color: tok.t2 }}>
            {ACADEMY_FOOTER.tagline}
          </p>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: tok.t3, marginTop: 10 }}>
            {ACADEMY_FOOTER.note}
          </p>
        </div>

        {ACADEMY_FOOTER.columns.map((column) => (
          <div key={column.label}>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.10em",
                textTransform: "uppercase",
                color: tok.t3,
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
        <MotusHubSection dark={dark} />
        <CatalogSection
          dark={dark}
          courses={courses}
          catalogError={catalogError}
          onCourseOpen={(course) =>
            trackNavigation("Ver curso", "catalogo", `/academia/${course.slug}`, "course_open")
          }
        />
        <AcademyPreviewSectionV2 dark={dark} courses={courses} />
        <OpenClassesSection dark={dark} />
        <TeachersSection dark={dark} courses={courses} />
        <LearningExperienceSection dark={dark} />
        <TrustCommunitySection dark={dark} />
        <FaqSection dark={dark} />
      </main>
      <Footer dark={dark} />
    </div>
  )
}
