import Link from "next/link"
import {
  ACADEMY_FAQS,
  ACADEMY_FINAL,
  ACADEMY_FOOTER,
  ACADEMY_HERO_ACTIONS,
  ACADEMY_LIMITS,
  ACADEMY_META,
  ACADEMY_STEPS,
  ACADEMY_TRUST,
} from "@/content/academy"
import {
  courseDurationLabel,
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  type AcademyCourse,
} from "@/lib/academy/catalog"

/** Shared server-rendered copy for crawlers, agents, and no-JS visitors. */
export function AcademySemanticBody({ courses }: { courses: AcademyCourse[] }) {
  return (
    <>
      <header>
        <p>{ACADEMY_META.audience}</p>
        <h1>{ACADEMY_META.headline}</h1>
        <p>{ACADEMY_META.lede}</p>
        <p>{ACADEMY_META.credentialLine}</p>
        <p>{ACADEMY_META.metaLine}</p>
        <p>
          <Link href={ACADEMY_HERO_ACTIONS.primary.href}>{ACADEMY_HERO_ACTIONS.primary.label}</Link>
          {" · "}
          <Link href={ACADEMY_HERO_ACTIONS.secondary.href}>{ACADEMY_HERO_ACTIONS.secondary.label}</Link>
          {" · "}
          <Link href="/SKILL.md">Brief para asistentes</Link>
        </p>
      </header>

      <section aria-label="Por qué Academia">
        <h2>Por qué Academia</h2>
        {ACADEMY_TRUST.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <section aria-label="Catálogo de cursos">
        <h2>Catálogo de cursos individuales</h2>
        <p>
          Cada tarjeta muestra datos publicados en el Hub: temario, precio y duración. Abre un curso para ver el
          detalle completo y comprarlo.
        </p>
        {courses.length === 0 ? (
          <p>Consulta el catálogo actualizado en Academia.</p>
        ) : (
          <ul>
            {courses.map((course) => {
              const duration = courseDurationLabel(course)
              const lessons = courseLessonCount(course)
              const price = coursePriceLabel(course)
              const suffix = coursePriceSuffix(course)
              return (
                <li key={course.id}>
                  <h3>
                    <Link href={`/academia/${course.slug}`}>{course.title}</Link>
                  </h3>
                  <p>{course.summary}</p>
                  <p>
                    {price}
                    {suffix ? ` ${suffix}` : ""} · {lessons} lecciones
                    {duration ? ` · ${duration}` : ""}
                  </p>
                  {course.instructor ? <p>Instructor: {course.instructor}</p> : null}
                  {course.modules.length > 0 ? (
                    <ul>
                      {course.modules.map((courseModule) => (
                        <li key={courseModule.id}>{courseModule.title}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p>
                    <Link href={`/academia/${course.slug}`}>Ver curso y comprar</Link>
                  </p>
                </li>
              )
            })}
          </ul>
        )}
        <p>
          <Link href="/academia">Entrar a Academia</Link>
        </p>
      </section>

      <section aria-label={ACADEMY_STEPS.heading}>
        <h2>{ACADEMY_STEPS.heading}</h2>
        <p>{ACADEMY_STEPS.lede}</p>
        <ol>
          {ACADEMY_STEPS.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong> — {step.description}
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes</h2>
        {ACADEMY_FAQS.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <section aria-label={ACADEMY_FINAL.heading}>
        <h2>{ACADEMY_FINAL.heading}</h2>
        <p>{ACADEMY_FINAL.lede}</p>
        <p>
          <Link href={ACADEMY_FINAL.primary.href}>{ACADEMY_FINAL.primary.label}</Link>
          {" · "}
          <Link href={ACADEMY_FINAL.secondary.href}>{ACADEMY_FINAL.secondary.label}</Link>
        </p>
      </section>

      <footer>
        <h2>Límites</h2>
        <ul>
          {ACADEMY_LIMITS.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {ACADEMY_FOOTER.columns.map((column) => (
          <div key={column.label}>
            <h2>{column.label}</h2>
            <ul>
              {column.links.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    <Link href={item.href}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <h2>Redes</h2>
        <ul>
          {ACADEMY_FOOTER.socials.map((item) => (
            <li key={item.id}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <p>
          {ACADEMY_META.footerBrand}. {ACADEMY_META.footerLegal}
        </p>
      </footer>
    </>
  )
}
