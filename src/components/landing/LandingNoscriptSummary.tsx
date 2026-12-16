import { AcademySemanticBody } from "@/components/landing/AcademySemanticBody"
import type { AcademyCourse } from "@/lib/academy/catalog"

/** Plain HTML for agents/browsers without JavaScript. */
export function LandingNoscriptSummary({ courses }: { courses: AcademyCourse[] }) {
  return (
    <noscript>
      <article
        lang="es"
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: 24,
          fontFamily: "system-ui, sans-serif",
          lineHeight: 1.55,
          color: "#0E0A1A",
          background: "#F0ECF9",
        }}
      >
        <AcademySemanticBody courses={courses} />
      </article>
    </noscript>
  )
}
