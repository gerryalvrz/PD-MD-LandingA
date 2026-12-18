import { LandingJsonLd } from "@/components/seo/LandingJsonLd"
import AcademyLanding from "@/components/landing/AcademyLanding"
import { LandingSemanticShell } from "@/components/landing/LandingSemanticShell"
import { getAcademyCatalog } from "@/lib/academy/catalog"

export const revalidate = 300

export default async function HomePage() {
  const { courses, error } = await getAcademyCatalog()

  return (
    <>
      <LandingJsonLd courses={courses} />
      <LandingSemanticShell courses={courses} />
      <AcademyLanding courses={courses} catalogError={error} />
    </>
  )
}
