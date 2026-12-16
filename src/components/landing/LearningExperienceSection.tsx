import { BookOpen, GraduationCap, Library, UserRound, Users } from "lucide-react"
import { AcademySectionHeading, AcademySectionLabel } from "@/components/landing/AcademySection"
import {
  InteractiveSelector,
  type InteractiveSelectorOption,
} from "@/components/ui/interactive-selector"
import { ACADEMY_LEARNING_COPY } from "@/content/academy"
import { T } from "@/lib/landing-theme"

const LEARNING_CAROUSEL: InteractiveSelectorOption[] = [
  {
    title: "Aprendizaje online",
    description: "Estudia desde tu dispositivo, a tu ritmo.",
    image: "/experience/membresia/manual-clinico.jpg",
    icon: <BookOpen size={22} className="text-white" aria-hidden="true" />,
  },
  {
    title: "Contenido del curso",
    description: "Una experiencia enfocada en el contenido del curso.",
    image: "/experience/membresia/biblioteca-virtual.jpg",
    icon: <Library size={22} className="text-white" aria-hidden="true" />,
  },
  {
    title: "Lecciones y materiales",
    description: "Cada curso reúne sus lecciones y materiales en un solo lugar.",
    image: "/experience/membresia/formacion-continua.jpg",
    icon: <GraduationCap size={22} className="text-white" aria-hidden="true" />,
  },
  {
    title: "Tu cuenta",
    description: "Consulta tu avance y retoma el contenido cuando quieras.",
    image: "/experience/membresia/perfil-imagen.png",
    icon: <UserRound size={22} className="text-white" aria-hidden="true" />,
  },
  {
    title: "Formación profesional",
    description: "Formación especializada para profesionales de la Salud Mental.",
    image: "/experience/membresia/comunidad-practica.jpg",
    imagePosition: "right center",
    icon: <Users size={22} className="text-white" aria-hidden="true" />,
  },
]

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

          <InteractiveSelector
            dark={dark}
            options={LEARNING_CAROUSEL}
            aria-label="Fotos de la experiencia de aprendizaje de Academia"
          />
        </div>
      </div>
    </section>
  )
}
