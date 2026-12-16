import { GlassCta } from "@/components/ui/glass-cta"
import { AcademySectionHeading, AcademySectionLabel } from "@/components/landing/AcademySection"
import { MediaSlot } from "@/components/landing/MediaSlot"
import { ACADEMY_OPEN_CLASSES, type AcademyOpenClass } from "@/content/academy"
import { T } from "@/lib/landing-theme"

export function OpenClassesSection({
  dark,
  items = ACADEMY_OPEN_CLASSES,
}: {
  dark: boolean
  items?: ReadonlyArray<AcademyOpenClass>
}) {
  const tok = dark ? T.dark : T.light
  if (items.length === 0) return null

  const item = items[0]

  return (
    <section
      id="clases-abiertas"
      style={{
        background: tok.bg,
        padding: "clamp(56px, 8vh, 96px) clamp(20px, 5vw, 72px)",
        scrollMarginTop: 88,
      }}
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <MediaSlot
          dark={dark}
          src={item.imageSrc}
          alt={item.imageAlt ?? item.title}
          ratio="16 / 10"
        />
        <div>
          <AcademySectionLabel>Clases abiertas</AcademySectionLabel>
          <AcademySectionHeading tok={tok}>{item.title}</AcademySectionHeading>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 14,
              lineHeight: 1.6,
              color: tok.t2,
              marginTop: 14,
            }}
          >
            {item.speakerName}
            {item.speakerCredentials ? ` · ${item.speakerCredentials}` : ""}
          </p>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 14,
              lineHeight: 1.6,
              color: tok.t2,
              marginTop: 6,
            }}
          >
            {item.date} · {item.time} · {item.modality}
          </p>
          <div style={{ marginTop: 24 }}>
            <GlassCta href={item.registrationUrl} dark={dark}>
              Inscribirme gratis
            </GlassCta>
          </div>
        </div>
      </div>
    </section>
  )
}
