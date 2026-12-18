import {
  ACADEMY_FAQS,
  ACADEMY_META,
  ACADEMY_TEACHER_PROFILES,
} from "@/content/academy"
import { normalizeTeacherName } from "@/lib/academy/teachers"
import {
  courseCurrency,
  coursePriceAmount,
  courseRequiresPayment,
  type AcademyCourse,
} from "@/lib/academy/catalog"
import { getSiteUrl } from "@/lib/site-url"

export function LandingJsonLd({ courses }: { courses: AcademyCourse[] }) {
  const siteUrl = getSiteUrl()
  const personId = `${siteUrl}/#benjamin-buzali`
  const teacherProfile = ACADEMY_TEACHER_PROFILES["benjamin buzali"]
  const teacherName =
    teacherProfile?.displayName?.replace(/^Mtro\.\s*/i, "").replace(/\.$/, "") ?? "Benjamin Buzali"
  const teacherSameAs =
    teacherProfile?.profiles
      ?.filter((profile) => profile.label !== "Playlist educativa")
      .map((profile) => profile.href) ?? []
  const isBuzali = (instructor?: string | null) =>
    instructor ? normalizeTeacherName(instructor).includes("buzali") : false

  const courseItems = courses.map((course) => {
    const url = `${siteUrl}/academia/${course.slug}`
    const paid = courseRequiresPayment(course)
    const instructor = isBuzali(course.instructor)
      ? { "@id": personId }
      : course.instructor
        ? { "@type": "Person", name: course.instructor }
        : null
    return {
      "@type": "Course",
      "@id": `${url}#course`,
      name: course.title,
      description: course.summary,
      url,
      inLanguage: "es",
      provider: { "@id": `${siteUrl}/#organization` },
      ...(instructor ? { instructor } : {}),
      offers: paid
        ? {
            "@type": "Offer",
            url,
            price: String(coursePriceAmount(course)),
            priceCurrency: courseCurrency(course),
            availability: "https://schema.org/InStock",
            category:
              course.billingInterval === "monthly" ? "subscription" : "one-time purchase",
            seller: { "@id": `${siteUrl}/#organization` },
          }
        : {
            "@type": "Offer",
            url,
            price: "0",
            priceCurrency: courseCurrency(course),
            availability: "https://schema.org/InStock",
            seller: { "@id": `${siteUrl}/#organization` },
          },
    }
  })

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: ACADEMY_META.orgName,
        url: siteUrl,
        email: ACADEMY_META.orgEmail,
        logo: `${siteUrl}/logo.svg`,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: teacherName,
        honorificPrefix: "Mtro.",
        description: teacherProfile?.bio,
        jobTitle: "Psicólogo, psicoterapeuta, docente y autor",
        url: `${siteUrl}/#docentes`,
        image: `${siteUrl}/cursos/benjamin-buzali.webp`,
        sameAs: teacherSameAs,
        knowsAbout: [
          "Anorexia",
          "Bulimia",
          "Trastornos de la conducta alimentaria",
          "Trastorno límite de la personalidad",
          "Neurosis borderline",
          "Psicosis",
          "Psicoanálisis",
          "Práctica clínica digital",
        ],
        worksFor: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: ACADEMY_META.title,
        description: ACADEMY_META.description,
        inLanguage: "es",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: ACADEMY_META.title,
        description: ACADEMY_META.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "es",
        primaryImageOfPage: `${siteUrl}/og-academia.jpg`,
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        url: siteUrl,
        mainEntity: ACADEMY_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#catalog`,
        url: `${siteUrl}/#catalogo`,
        name: "Cursos individuales de Academia",
        numberOfItems: courseItems.length,
        itemListElement: courseItems.map((course, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: course,
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
