import { AcademySectionHeading, AcademySectionLabel } from "@/components/landing/AcademySection"
import { MediaSlot } from "@/components/landing/MediaSlot"
import { ACADEMY_LEARNING_COPY } from "@/content/academy"
import { T } from "@/lib/landing-theme"

export function LearningExperienceSection({ dark }: { dark: boolean }) {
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
        <div style={{ maxWidth: 720, marginBottom: 34 }}>
          <AcademySectionLabel>{ACADEMY_LEARNING_COPY.label}</AcademySectionLabel>
          <AcademySectionHeading tok={tok}>{ACADEMY_LEARNING_COPY.heading}</AcademySectionHeading>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 15,
              lineHeight: 1.65,
              color: tok.t2,
              marginTop: 14,
            }}
          >
            {ACADEMY_LEARNING_COPY.lede}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            {ACADEMY_LEARNING_COPY.points.map((point, index) => (
              <div
                key={point.title}
                style={{
                  padding: index === 0 ? "0 0 22px" : "22px 0",
                  borderTop: index === 0 ? "none" : `1px solid ${tok.cardBorder}`,
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-jura)",
                    fontWeight: 700,
                    fontSize: 20,
                    color: tok.t1,
                    marginBottom: 8,
                  }}
                >
                  {point.title}
                </h3>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.6, color: tok.t2 }}>
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <MediaSlot
            dark={dark}
            alt="Vista del aula virtual de Academia"
            ratio="16 / 10"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
