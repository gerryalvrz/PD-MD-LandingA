import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { MotusHubProductCards } from "@/components/landing/MotusHubProductCards"
import { GlassCta } from "@/components/ui/glass-cta"
import { GlassEffect, GlassFilter } from "@/components/ui/liquid-glass"
import { T } from "@/lib/landing-theme"
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Motus Hub — Vista previa",
  description:
    "Vista previa de las tarjetas de producto de Motus Hub: Academia, Portal Clínico y Motus Passport.",
  alternates: {
    canonical: "/preview/motus-hub",
  },
  robots: {
    index: false,
    follow: false,
  },
}

const PREVIEW_NAV = [
  { id: "motus-hub-academia", label: "Academia" },
  { id: "motus-hub-motus-passport", label: "Motus Passport" },
  { id: "motus-hub-portal-clinico", label: "Portal Clínico" },
]

const previewTheme = {
  "--preview-bg": T.dark.bg,
  "--preview-t1": T.dark.t1,
  "--preview-t2": T.dark.t2,
  "--preview-t3": T.dark.t3,
} as CSSProperties

export default function MotusHubPreviewPage() {
  return (
    <div id="top" className={styles.page} style={previewTheme}>
      <GlassFilter />
      <div className={styles.atmosphere} aria-hidden="true" />

      <header className={styles.navWrap}>
        <GlassEffect className={styles.navGlass}>
          <nav className={styles.nav} aria-label="Vista previa de Motus Hub">
            <a className={styles.brand} href="#top" aria-label="Motus Hub, inicio">
              <img src="/logo.svg" alt="" width={26} height={26} />
              <span>Motus Hub</span>
            </a>

            <div className={styles.navLinks}>
              {PREVIEW_NAV.map((item) => (
                <a key={item.id} className={styles.navLink} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>

            <span className={styles.previewPill}>
              <span className={styles.previewDot} aria-hidden="true" />
              Vista previa
            </span>
          </nav>
        </GlassEffect>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="preview-title">
          <p className={styles.eyebrow}>
            <span className={styles.heroDots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Motus Hub
          </p>
          <h1 id="preview-title" className={styles.title}>
            <span className={styles.titleLine}>Tu práctica clínica,</span>{" "}
            <span className={styles.titleLine}>en un solo lugar.</span>
          </h1>
          <p className={styles.lede}>
            Formación, práctica y trayectoria profesional, reunidas en una experiencia
            diseñada para profesionales de la salud mental.
          </p>
          <div className={styles.heroActions}>
            <GlassCta href="#productos" variant="outline" small>
              Explorar productos
            </GlassCta>
          </div>
        </section>

        <section
          id="productos"
          className={styles.products}
          aria-labelledby="productos-heading"
        >
          <div className={styles.productsHead}>
            <h2 id="productos-heading" className={styles.productsLabel}>
              Productos
            </h2>
            <span className={styles.productsRule} aria-hidden="true" />
            <span className={styles.productsNote}>Un mismo Hub</span>
          </div>

          <MotusHubProductCards dark />
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <img src="/logo.svg" alt="" width={20} height={20} />
            <span>Motus Hub</span>
          </div>
          <p className={styles.footerNote}>
            Vista previa de integración · No indexada · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}
