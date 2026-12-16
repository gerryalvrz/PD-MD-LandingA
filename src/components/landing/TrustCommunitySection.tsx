import { AcademySectionHeading, AcademySectionLabel } from "@/components/landing/AcademySection"
import {
  ACADEMY_COLLABORATIONS,
  ACADEMY_TESTIMONIALS,
  type AcademyCollaboration,
  type AcademyTestimonial,
} from "@/content/academy"
import { T } from "@/lib/landing-theme"

export function TrustCommunitySection({
  dark,
  testimonials = ACADEMY_TESTIMONIALS,
  collaborations = ACADEMY_COLLABORATIONS,
}: {
  dark: boolean
  testimonials?: ReadonlyArray<AcademyTestimonial>
  collaborations?: ReadonlyArray<AcademyCollaboration>
}) {
  const tok = dark ? T.dark : T.light
  if (testimonials.length === 0 && collaborations.length === 0) return null

  return (
    <section
      id="confianza"
      style={{
        background: tok.bg,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ maxWidth: 720, marginBottom: 34 }}>
          <AcademySectionLabel>Confianza y comunidad</AcademySectionLabel>
          <AcademySectionHeading tok={tok}>Formación con respaldo real.</AcademySectionHeading>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={`${testimonial.name}-${testimonial.quote}`}
                style={{ margin: 0, paddingTop: 20, borderTop: `1px solid ${tok.cardBorder}` }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-jura)",
                    fontSize: 20,
                    lineHeight: 1.4,
                    color: tok.t1,
                    marginBottom: 12,
                  }}
                >
                  “{testimonial.quote}”
                </p>
                <footer style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: tok.t2 }}>
                  {testimonial.name}
                  {testimonial.context ? ` · ${testimonial.context}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : null}

        {collaborations.length > 0 ? (
          <div style={{ marginTop: testimonials.length > 0 ? 36 : 0 }}>
            {collaborations.map((collaboration) => (
              <div key={collaboration.name}>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, color: tok.t2 }}>
                  {collaboration.name}
                  {collaboration.description ? ` · ${collaboration.description}` : ""}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
