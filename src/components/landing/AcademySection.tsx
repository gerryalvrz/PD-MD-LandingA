import { ACCENT, type Tok } from "@/lib/landing-theme"

export function AcademySectionLabel({
  children,
  color = ACCENT.iris,
}: {
  children: React.ReactNode
  color?: string
}) {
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

export function AcademySectionHeading({
  children,
  tok,
}: {
  children: React.ReactNode
  tok: Tok
}) {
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
