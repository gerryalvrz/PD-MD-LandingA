import { AcademySemanticBody } from "@/components/landing/AcademySemanticBody"
import type { AcademyCourse } from "@/lib/academy/catalog"

/**
 * Server-rendered semantic document for crawlers/agents.
 * Kept in the DOM (not display:none / opacity:0 / hidden) via a 0-height clip
 * so extractors that ignore CSS still receive structured copy.
 */
export function LandingSemanticShell({ courses }: { courses: AcademyCourse[] }) {
  return (
    <article
      className="landing-semantic-shell"
      lang="es"
      aria-label="Contenido MotusDAO Academia para indexación"
      data-agent-document="true"
    >
      <AcademySemanticBody courses={courses} />
    </article>
  )
}
