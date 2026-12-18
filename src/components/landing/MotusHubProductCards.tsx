"use client"

import { Fragment, useCallback, useState, type CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"
import { GlassEffect } from "@/components/ui/liquid-glass"
import {
  AcademiaExplorerModal,
  MotusPassportExplorerModal,
  PortalClinicoExplorerModal,
} from "@/components/landing/AcademiaExplorerModal"
import { T } from "@/lib/landing-theme"
import { newTabProps } from "@/lib/new-tab"
import styles from "./MotusHubProductCards.module.css"

type AccentPalette = {
  accent: string
  glow: string
  soft: string
  border: string
}

type Product = {
  id: string
  kind: string
  title: string
  description: string
  meta: string
  href: string
  icon: string
  iconAlt: string
  iconX: string
  iconY: string
  iconScale: string
  accents: {
    dark: AccentPalette
    light: AccentPalette
  }
}

/**
 * Approved transparent masters copied byte-for-byte from
 * 3D-Assets/reviews/motusdao-v1/delivery_v1/ into public/preview/motus-hub/.
 * Each card palette follows its icon: orange (Academia), lilac (Portal
 * Clínico) and green (Motus Passport). Icon offsets optically center the
 * alpha bounding box of each 1024×1024 PNG; iconScale equalizes their
 * rendered height without touching the approved masters.
 */
const PRODUCTS: Product[] = [
  {
    id: "academia",
    kind: "Formación",
    title: "Academia",
    description: "Formación actualizada y especializada para profesionales de la salud mental.",
    meta: "Cursos individuales",
    href: "https://app.motusdao.org/academia",
    icon: "/preview/motus-hub/academia.png",
    iconAlt: "Gorra de graduación de cristal naranja",
    iconX: "-50.93%",
    iconY: "-53.91%",
    iconScale: "0.98",
    accents: {
      dark: {
        accent: "#FF9A62",
        glow: "rgba(255, 122, 61, 0.22)",
        soft: "rgba(255, 122, 61, 0.085)",
        border: "rgba(255, 122, 61, 0.34)",
      },
      light: {
        accent: "#B0450F",
        glow: "rgba(234, 88, 12, 0.18)",
        soft: "rgba(234, 88, 12, 0.08)",
        border: "rgba(180, 69, 15, 0.3)",
      },
    },
  },
  {
    id: "motus-passport",
    kind: "Trayectoria",
    title: "Motus Passport",
    description: "Tus logros académicos y profesionales, reunidos en una sola identidad.",
    meta: "Tú decides qué compartir",
    href: "https://app.motusdao.org/academia/mis-cursos",
    icon: "/preview/motus-hub/motus-passport.png",
    iconAlt: "Tarjeta de cristal verde con un sello de verificación",
    iconX: "-55.03%",
    iconY: "-51.07%",
    iconScale: "1.02",
    accents: {
      dark: {
        accent: "#7CDB95",
        glow: "rgba(95, 220, 140, 0.2)",
        soft: "rgba(95, 220, 140, 0.08)",
        border: "rgba(95, 220, 140, 0.34)",
      },
      light: {
        accent: "#0F7A3D",
        glow: "rgba(22, 163, 74, 0.16)",
        soft: "rgba(22, 163, 74, 0.07)",
        border: "rgba(15, 122, 61, 0.26)",
      },
    },
  },
  {
    id: "portal-clinico",
    kind: "Práctica",
    title: "Portal Clínico",
    description: "Herramientas profesionales para operar tu práctica clínica digital.",
    meta: "Validación e invitación",
    href: "https://app.motusdao.org/academia/05-portal-clinico",
    icon: "/preview/motus-hub/portal-clinico.png",
    iconAlt: "Portapapeles de cristal lila con un cerebro",
    iconX: "-47.95%",
    iconY: "-49.36%",
    iconScale: "0.86",
    accents: {
      dark: {
        accent: "#B7ADFF",
        glow: "rgba(155, 138, 255, 0.22)",
        soft: "rgba(155, 138, 255, 0.085)",
        border: "rgba(155, 138, 255, 0.36)",
      },
      light: {
        accent: "#5B4BC4",
        glow: "rgba(110, 86, 207, 0.18)",
        soft: "rgba(110, 86, 207, 0.07)",
        border: "rgba(91, 75, 196, 0.26)",
      },
    },
  },

]

function gridTokens(dark: boolean): CSSProperties {
  const tok = dark ? T.dark : T.light

  return {
    "--hub-t1": tok.t1,
    "--hub-t2": dark ? "rgba(255, 255, 255, 0.72)" : "rgba(14, 10, 26, 0.7)",
    "--hub-card": tok.card,
    "--hub-card-border": tok.cardBorder,
    "--hub-hairline": tok.cardBorder,
    "--hub-card-inset": dark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.08)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    "--hub-card-shadow": dark
      ? "0 30px 70px -48px rgba(0, 0, 0, 0.9)"
      : "0 26px 60px -40px rgba(110, 86, 207, 0.28)",
    "--hub-disc-border": dark ? "rgba(255, 255, 255, 0.07)" : "rgba(255, 255, 255, 0.65)",
    "--hub-disc-bg": dark
      ? "radial-gradient(circle at 36% 28%, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.025) 48%, rgba(255, 255, 255, 0.008) 70%)"
      : "radial-gradient(circle at 36% 28%, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0.3) 48%, rgba(255, 255, 255, 0.08) 70%)",
    "--hub-disc-shadow": dark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 -18px 30px rgba(0, 0, 0, 0.16)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -18px 30px rgba(110, 86, 207, 0.07)",
    "--hub-icon-shadow": dark
      ? "drop-shadow(0 20px 26px rgba(0, 0, 0, 0.28))"
      : "drop-shadow(0 16px 20px rgba(14, 10, 26, 0.16))",
    "--hub-icon-shadow-hover": dark
      ? "drop-shadow(0 26px 32px rgba(0, 0, 0, 0.34))"
      : "drop-shadow(0 22px 26px rgba(14, 10, 26, 0.2))",
  } as CSSProperties
}

function ConnectorArrow({
  from,
  to,
  gradientId,
}: {
  from: AccentPalette
  to: AccentPalette
  gradientId: string
}) {
  const id = `motus-hub-arrow-${gradientId}`

  return (
    <div className={styles.connector} aria-hidden="true">
      <GlassEffect
        className={styles.connectorGlass}
        style={{
          backgroundImage: `linear-gradient(135deg, ${from.glow}, ${to.glow})`,
        }}
      >
        <span className={styles.connectorIcon}>
          <svg
            className={styles.connectorArrow}
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            focusable="false"
          >
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={from.accent} />
                <stop offset="1" stopColor={to.accent} />
              </linearGradient>
            </defs>
            <path
              d="M4 12h15M13 6l6 6-6 6"
              stroke={`url(#${id})`}
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </GlassEffect>
    </div>
  )
}

export function MotusHubProductCards({ dark }: { dark: boolean }) {
  const [openModal, setOpenModal] = useState<
    "academia" | "motus-passport" | "portal-clinico" | null
  >(null)
  const openAcademia = useCallback(() => setOpenModal("academia"), [])
  const openPassport = useCallback(() => setOpenModal("motus-passport"), [])
  const openPortal = useCallback(() => setOpenModal("portal-clinico"), [])
  const closeModal = useCallback(() => setOpenModal(null), [])

  return (
    <>
      <div className={styles.grid} style={gridTokens(dark)}>
        {PRODUCTS.map((product, index) => {
          const accent = product.accents[dark ? "dark" : "light"]
          const next = PRODUCTS[index + 1]
          const nextAccent = next ? next.accents[dark ? "dark" : "light"] : null
          const modalTarget: "academia" | "motus-passport" | "portal-clinico" | null =
            product.id === "academia"
              ? "academia"
              : product.id === "motus-passport"
                ? "motus-passport"
                : product.id === "portal-clinico"
                  ? "portal-clinico"
                  : null
          const modalName =
            modalTarget === "academia"
              ? "Academia"
              : modalTarget === "motus-passport"
                ? "Motus Passport"
                : "Portal Clínico"
          const openProductModal =
            modalTarget === "academia"
              ? openAcademia
              : modalTarget === "motus-passport"
                ? openPassport
                : openPortal
          const cardStyle = {
            "--card-accent": accent.accent,
            "--card-glow": accent.glow,
            "--card-soft": accent.soft,
            "--card-border": accent.border,
            "--icon-x": product.iconX,
            "--icon-y": product.iconY,
            "--icon-scale": product.iconScale,
          } as CSSProperties

          const cardContent = (
            <>
              <div className={styles.cardTop}>
                <span className={styles.cardKind}>{product.kind}</span>
              </div>

              <div className={styles.visual}>
                <img
                  className={styles.icon}
                  src={product.icon}
                  alt={product.iconAlt}
                  width={1024}
                  height={1024}
                  draggable={false}
                  decoding="async"
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <p className={styles.cardDescription}>{product.description}</p>

                <div className={styles.cardFooter}>
                  <span className={styles.cardMeta}>{product.meta}</span>
                  {modalTarget ? (
                    <button
                      type="button"
                      className={styles.explore}
                      onClick={(event) => {
                        event.stopPropagation()
                        openProductModal()
                      }}
                      aria-haspopup="dialog"
                    >
                      Explorar
                      <span className={styles.exploreIcon} aria-hidden="true">
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </span>
                      <span className={styles.srOnly}>
                        {" "}
                        (abre una ventana con información de {modalName})
                      </span>
                    </button>
                  ) : (
                    <span className={styles.explore}>
                      Explorar
                      <span className={styles.exploreIcon} aria-hidden="true">
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </span>
                      <span className={styles.srOnly}> (abre en una pestaña nueva)</span>
                    </span>
                  )}
                </div>
              </div>
            </>
          )

          return (
            <Fragment key={product.id}>
              {modalTarget ? (
                <article
                  id={`motus-hub-${product.id}`}
                  className={styles.card}
                  style={cardStyle}
                  onClick={openProductModal}
                >
                  {cardContent}
                </article>
              ) : (
                <a
                  id={`motus-hub-${product.id}`}
                  className={styles.card}
                  href={product.href}
                  style={cardStyle}
                  {...newTabProps(product.href)}
                >
                  {cardContent}
                </a>
              )}

              {next && nextAccent ? (
                <ConnectorArrow
                  from={accent}
                  to={nextAccent}
                  gradientId={`${product.id}-${next.id}`}
                />
              ) : null}
            </Fragment>
          )
        })}
      </div>

      {openModal === "academia" ? (
        <AcademiaExplorerModal dark={dark} onClose={closeModal} />
      ) : null}
      {openModal === "motus-passport" ? (
        <MotusPassportExplorerModal dark={dark} onClose={closeModal} />
      ) : null}
      {openModal === "portal-clinico" ? (
        <PortalClinicoExplorerModal dark={dark} onClose={closeModal} />
      ) : null}
    </>
  )
}
