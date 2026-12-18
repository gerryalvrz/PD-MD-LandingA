"use client"

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react"
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  CalendarDays,
  GraduationCap,
  KeyRound,
  MonitorSmartphone,
  Network,
  Share2,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
} from "lucide-react"
import { GlassCta } from "@/components/ui/glass-cta"
import { GlassEffect } from "@/components/ui/liquid-glass"
import { ACCENT, T } from "@/lib/landing-theme"
import styles from "./AcademiaExplorerModal.module.css"

const ACADEMIA_URL = "https://app.motusdao.org/academia"
const PASSPORT_URL = "https://app.motusdao.org/academia/mis-cursos"
const PORTAL_URL = "https://app.motusdao.org/academia/05-portal-clinico"

function ExplorerShell({
  dark,
  onClose,
  eyebrow,
  title,
  description,
  href,
  ctaLabel,
  children,
}: {
  dark: boolean
  onClose: () => void
  eyebrow: string
  title: ReactNode
  description: string
  href: string
  ctaLabel: string
  children: ReactNode
}) {
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const tok = dark ? T.dark : T.light

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== "Tab") return

      const root = dialogRef.current
      if (!root) return

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !root.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !root.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [onClose])

  const modalTokens = {
    "--acad-t1": tok.t1,
    "--acad-t2": dark ? "rgba(255, 255, 255, 0.78)" : "rgba(14, 10, 26, 0.72)",
    "--acad-card": tok.card,
    "--acad-border": tok.cardBorder,
    "--acad-accent": dark ? ACCENT.lilac : ACCENT.deep,
  } as CSSProperties

  return (
    <div
      className={styles.backdrop}
      data-theme={dark ? "dark" : "light"}
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        style={modalTokens}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Cerrar"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <GlassEffect
          className={`rounded-3xl ${styles.glass}`}
          style={{
            // Mismo glass del topbar, con una base más presente para que el
            // texto se lea sobre el overlay del modal.
            backgroundColor: dark ? "rgba(14, 10, 26, 0.55)" : "rgba(248, 246, 255, 0.66)",
            backgroundImage: dark
              ? "linear-gradient(135deg, rgba(16, 10, 30, 0.36), rgba(38, 16, 58, 0.30))"
              : "linear-gradient(135deg, rgba(255, 255, 255, 0.36), rgba(245, 238, 255, 0.30))",
          }}
        >
          <div className={styles.panel}>
            <header className={styles.header}>
              <p className={styles.eyebrow}>{eyebrow}</p>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              <p id={descriptionId} className={styles.lede}>
                {description}
              </p>
            </header>

            {children}

            <div className={styles.actions}>
              <GlassCta href={href} dark={dark} small onClick={onClose}>
                <span className={styles.ctaInner}>
                  {ctaLabel}
                  <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span className={styles.srOnly}> (abre en una pestaña nueva)</span>
                </span>
              </GlassCta>
              <GlassCta variant="outline" dark={dark} small onClick={onClose}>
                Cerrar
              </GlassCta>
            </div>
          </div>
        </GlassEffect>
      </div>
    </div>
  )
}

export function AcademiaExplorerModal({
  dark,
  onClose,
}: {
  dark: boolean
  onClose: () => void
}) {
  return (
    <ExplorerShell
      dark={dark}
      onClose={onClose}
      eyebrow="Academia"
      title={
        <>
          Estudia a tu ritmo.{" "}
          <span className={styles.titleAccent}>Aprende con otros.</span>
        </>
      }
      description="Academia es un lugar para estudiar por tu cuenta y con otros: cursos a tu ritmo, eventos para reunir a profesionales y una comunidad que evita que tu práctica se quede aislada. Cursos que se adaptan a tu práctica y al nuevo paradigma digital."
      href={ACADEMIA_URL}
      ctaLabel="Ir a Academia"
    >
      <div
        className={styles.diagram}
        role="group"
        aria-label="Cómo funciona Academia: estudia por tu cuenta, aprende con otros profesionales y prepárate para practicar dentro de MotusDAO"
      >
        <div className={styles.branch}>
          <div className={`${styles.node} ${styles.nodeSolo}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <BookOpen size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>01 · Estudia por tu cuenta</span>
            </div>
            <h3 className={styles.nodeTitle}>Aprende a tu ritmo</h3>
            <p className={styles.nodeCopy}>
              Cursos y lecciones en tu cuenta para avanzar cuando quieras, sin horarios
              rígidos.
            </p>
            <div className={styles.studyVisual} aria-hidden="true">
              <span className={styles.studyLine} style={{ width: "78%" }} />
              <span className={styles.studyLine} style={{ width: "58%" }} />
              <span className={styles.studyLine} style={{ width: "90%" }} />
            </div>
          </div>

          <div className={styles.plus} aria-hidden="true">
            +
          </div>

          <div className={`${styles.node} ${styles.nodeCommunity}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Users size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>02 · Aprende con otros</span>
            </div>
            <h3 className={styles.nodeTitle}>Encuentra a profesionales</h3>
            <p className={styles.nodeCopy}>
              Eventos para reunir a profesionales, compartir experiencias y contrastar
              criterios.
            </p>
            <div className={styles.communityVisual} aria-hidden="true">
              <span className={styles.eventPill}>
                <CalendarDays size={12} strokeWidth={1.8} />
                Eventos
              </span>
            </div>
          </div>
        </div>

        <div className={styles.merge} aria-hidden="true">
          <svg viewBox="0 0 600 54" preserveAspectRatio="none" focusable="false">
            <path d="M150 0 V14 C150 32 234 30 296 46" />
            <path d="M450 0 V14 C450 32 366 30 304 46" />
          </svg>
          <span className={styles.mergeDot} />
        </div>

        <div className={`${styles.node} ${styles.nodeOutcome}`}>
          <div className={styles.outcomeCopy}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Network size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>03 · Formación para la práctica</span>
            </div>
            <h3 className={styles.nodeTitle}>Prepárate para una práctica clínica digital</h3>
            <p className={styles.nodeCopy}>
              Actualizada y ética. Si completas todos los cursos, llenas tu pasaporte con
              habilidades necesarias para tu práctica clínica digital, la Academia es una
              nueva experiencia para consolidar tu experiencia en la nueva era de la
              inteligencia artificial.
            </p>
          </div>
          <div className={styles.networkVisual} aria-hidden="true">
            <span className={styles.networkIcon}>
              <MonitorSmartphone size={56} strokeWidth={1.3} />
            </span>
          </div>
        </div>
      </div>

      <p className={styles.takeaway}>Formación actualizada. Práctica con criterio.</p>
    </ExplorerShell>
  )
}

export function MotusPassportExplorerModal({
  dark,
  onClose,
}: {
  dark: boolean
  onClose: () => void
}) {
  return (
    <ExplorerShell
      dark={dark}
      onClose={onClose}
      eyebrow="Motus Passport"
      title={
        <>
          Tu recorrido académico.{" "}
          <span className={styles.titleAccent}>Tu identidad profesional.</span>
        </>
      }
      description="Motus Passport reúne tus cursos, habilidades y logros profesionales en una sola identidad. Tú decides qué compartir y con quién."
      href={PASSPORT_URL}
      ctaLabel="Ir a Motus Passport"
    >
      <div
        className={styles.diagram}
        role="group"
        aria-label="Cómo funciona Motus Passport: tus cursos y logros se reúnen en una identidad profesional que tú decides compartir"
      >
        <div className={styles.branch}>
          <div className={`${styles.node} ${styles.nodeSolo}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <GraduationCap size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>01 · Cursos y habilidades</span>
            </div>
            <h3 className={styles.nodeTitle}>Cada curso cuenta</h3>
            <p className={styles.nodeCopy}>
              Los cursos que completas están diseñados para sumar habilidades digitales
              clínicas y poder mostrar tus logros en tu pasaporte profesional.
            </p>
            <div className={styles.studyVisual} aria-hidden="true">
              <span className={styles.studyLine} style={{ width: "82%" }} />
              <span className={styles.studyLine} style={{ width: "64%" }} />
              <span className={styles.studyLine} style={{ width: "92%" }} />
            </div>
          </div>

          <div className={styles.plus} aria-hidden="true">
            +
          </div>

          <div className={`${styles.node} ${styles.nodeCommunity}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <BadgeCheck size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>02 · Logros y experiencia</span>
            </div>
            <h3 className={styles.nodeTitle}>Reúne tu trayectoria</h3>
            <p className={styles.nodeCopy}>
              Certificados, habilidades y experiencia profesional en un solo lugar.
            </p>
            <div className={styles.communityVisual} aria-hidden="true">
              <span className={styles.eventPill}>
                <GraduationCap size={12} strokeWidth={1.8} />
                Cursos
              </span>
              <span className={styles.eventPill}>
                <BadgeCheck size={12} strokeWidth={1.8} />
                Logros
              </span>
            </div>
          </div>
        </div>

        <div className={styles.merge} aria-hidden="true">
          <svg viewBox="0 0 600 54" preserveAspectRatio="none" focusable="false">
            <path d="M150 0 V14 C150 32 234 30 296 46" />
            <path d="M450 0 V14 C450 32 366 30 304 46" />
          </svg>
          <span className={styles.mergeDot} />
        </div>

        <div className={`${styles.node} ${styles.nodeOutcome}`}>
          <div className={styles.outcomeCopy}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Share2 size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>03 · Tu identidad profesional</span>
            </div>
            <h3 className={styles.nodeTitle}>Tú decides qué compartir</h3>
            <p className={styles.nodeCopy}>
              Motus Passport reúne tu trayectoria en una sola identidad y compártelo.
            </p>
          </div>
          <div className={styles.networkVisual} aria-hidden="true">
            <img
              className={styles.productArt}
              src="/preview/motus-hub/motus-passport.png"
              alt=""
              width={1024}
              height={1024}
              decoding="async"
              style={{ "--product-glow": "rgba(95, 220, 140, 0.18)" } as CSSProperties}
            />
          </div>
        </div>
      </div>

      <p className={styles.takeaway}>Tu trayectoria, en tus manos.</p>
    </ExplorerShell>
  )
}

export function PortalClinicoExplorerModal({
  dark,
  onClose,
}: {
  dark: boolean
  onClose: () => void
}) {
  return (
    <ExplorerShell
      dark={dark}
      onClose={onClose}
      eyebrow="Portal Clínico"
      title={
        <>
          Opera tu práctica{" "}
          <span className={styles.titleAccent}>en un espacio profesional.</span>
        </>
      }
      description="Portal Clínico reúne herramientas profesionales para operar tu práctica clínica digital. Se abre tras Validación humana, aprobación y bajo invitación únicamente."
      href={PORTAL_URL}
      ctaLabel="Ir al Portal Clínico"
    >
      <div
        className={styles.diagram}
        role="group"
        aria-label="Cómo funciona Portal Clínico: herramientas profesionales para tu práctica clínica digital, acceso mediante Validación humana e invitación, e inclusión en el Pase Motus Beta"
      >
        <div className={styles.branch}>
          <div className={`${styles.node} ${styles.nodeSolo}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Briefcase size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>01 · Herramientas profesionales</span>
            </div>
            <h3 className={styles.nodeTitle}>Opera tu práctica</h3>
            <p className={styles.nodeCopy}>
              Herramientas para tu práctica clínica digital reunidas en un solo espacio
              profesional.
            </p>
            <div className={styles.communityVisual} aria-hidden="true">
              <span className={styles.eventPill}>
                <Briefcase size={12} strokeWidth={1.8} />
                Práctica
              </span>
              <span className={styles.eventPill}>
                <Network size={12} strokeWidth={1.8} />
                Herramientas
              </span>
            </div>
          </div>

          <div className={styles.plus} aria-hidden="true">
            +
          </div>

          <div className={`${styles.node} ${styles.nodeCommunity}`}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <ShieldCheck size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>02 · Validación e invitación</span>
            </div>
            <h3 className={styles.nodeTitle}>Acceso con criterio</h3>
            <p className={styles.nodeCopy}>
              El acceso requiere Validación humana, aprobación e invitación. No hay compra
              pública directa.
            </p>
            <div className={styles.communityVisual} aria-hidden="true">
              <span className={styles.eventPill}>
                <ShieldCheck size={12} strokeWidth={1.8} />
                Validación
              </span>
              <span className={styles.eventPill}>
                <KeyRound size={12} strokeWidth={1.8} />
                Invitación
              </span>
            </div>
          </div>
        </div>

        <div className={styles.merge} aria-hidden="true">
          <svg viewBox="0 0 600 54" preserveAspectRatio="none" focusable="false">
            <path d="M150 0 V14 C150 32 234 30 296 46" />
            <path d="M450 0 V14 C450 32 366 30 304 46" />
          </svg>
          <span className={styles.mergeDot} />
        </div>

        <div className={`${styles.node} ${styles.nodeOutcome}`}>
          <div className={styles.outcomeCopy}>
            <div className={styles.nodeTop}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Stethoscope size={17} strokeWidth={1.8} />
              </span>
              <span className={styles.nodeKicker}>03 · Portal Clínico</span>
            </div>
            <h3 className={styles.nodeTitle}>Tu práctica, con herramientas profesionales</h3>
            <p className={styles.nodeCopy}>
              Un espacio para operar tu práctica clínica digital, con todas las herramientas
              que necesitas para operar.
            </p>
          </div>
          <div className={styles.networkVisual} aria-hidden="true">
            <img
              className={styles.productArt}
              src="/preview/motus-hub/portal-clinico.png"
              alt=""
              width={1024}
              height={1024}
              decoding="async"
              style={{ "--product-glow": "rgba(155, 138, 255, 0.2)" } as CSSProperties}
            />
          </div>
        </div>
      </div>

      <p className={styles.takeaway}>Herramientas profesionales. Acceso con criterio.</p>
    </ExplorerShell>
  )
}
