import { AcademySectionHeading, AcademySectionLabel } from "@/components/landing/AcademySection"
import { MotusHubProductCards } from "@/components/landing/MotusHubProductCards"
import { T } from "@/lib/landing-theme"

const ACCENT_AURA_DARK =
  "radial-gradient(46% 42% at 20% 0%, rgba(255, 122, 61, 0.07), transparent 72%), radial-gradient(44% 40% at 50% 0%, rgba(155, 138, 255, 0.08), transparent 72%), radial-gradient(46% 42% at 80% 0%, rgba(95, 220, 140, 0.06), transparent 72%)"

const ACCENT_AURA_LIGHT =
  "radial-gradient(46% 42% at 20% 0%, rgba(234, 88, 12, 0.08), transparent 72%), radial-gradient(44% 40% at 50% 0%, rgba(110, 86, 207, 0.09), transparent 72%), radial-gradient(46% 42% at 80% 0%, rgba(22, 163, 74, 0.07), transparent 72%)"

export function MotusHubSection({ dark }: { dark: boolean }) {
  const tok = dark ? T.dark : T.light

  return (
    <section
      id="motus-hub"
      aria-label="Tu recorrido en MotusDAO"
      style={{
        backgroundColor: tok.bgAlt,
        backgroundImage: dark ? ACCENT_AURA_DARK : ACCENT_AURA_LIGHT,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ maxWidth: 760, marginBottom: 34 }}>
          <AcademySectionLabel>Tu recorrido en MotusDAO</AcademySectionLabel>
          <AcademySectionHeading tok={tok}>
            Tu práctica clínica, en un solo lugar.
          </AcademySectionHeading>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 15,
              lineHeight: 1.65,
              color: dark ? "rgba(255, 255, 255, 0.72)" : "rgba(14, 10, 26, 0.7)",
              marginTop: 14,
            }}
          >
            Formación, práctica y trayectoria profesional, reunidas en una experiencia diseñada
            para profesionales de la salud mental.
          </p>
        </div>

        <MotusHubProductCards dark={dark} />
      </div>
    </section>
  )
}
