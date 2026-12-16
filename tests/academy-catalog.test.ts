import assert from "node:assert/strict"
import { test } from "node:test"
import {
  courseDurationLabel,
  courseLessonCount,
  coursePriceLabel,
  coursePriceSuffix,
  courseRequiresPayment,
  getAcademyCatalog,
  isIndividualCourse,
  selectIndividualCourses,
  type AcademyCourse,
} from "../src/lib/academy/catalog.ts"

const course = (overrides: Partial<AcademyCourse> = {}): AcademyCourse => ({
  id: "course_praxis_escucha",
  title: "Escucha clínica y patrones relacionales",
  slug: "escucha-clinica-patrones",
  summary: "Resumen público",
  priceAmount: "15",
  priceCurrency: "USD",
  billingInterval: "one_time",
  isFree: false,
  modules: [
    {
      id: "m1",
      title: "Módulo 1",
      lessons: [
        { id: "l1", title: "Lección 1", slug: "l1", duration: 12 },
        { id: "l2", title: "Lección 2", slug: "l2", duration: 18 },
      ],
    },
  ],
  ...overrides,
})

test("hide progressive route blocks while keeping individual published courses", () => {
  const courses = [
    course({ id: "genesis", slug: "01-genesis", title: "01 — Génesis" }),
    course({ id: "fundamentos", slug: "02-fundamentos", title: "02 — Fundamentos" }),
    course({ id: "praxis", slug: "03-praxis", title: "03 — Praxis" }),
    course({ id: "validacion", slug: "04-validacion", title: "04 — Validación" }),
    course({ id: "portal", slug: "05-portal-clinico", title: "05 — Portal Clínico" }),
    course({ id: "legacy-alias", slug: "practica-digital" }),
    course({ id: "legacy-hidden", slug: "curso-online" }),
    course({ id: "individual", slug: "escucha-clinica-patrones" }),
    course({ id: "individual-2", slug: "programa-avanzado-logica-discurso-clinica" }),
  ]

  assert.deepEqual(
    selectIndividualCourses(courses).map((item) => item.slug),
    ["escucha-clinica-patrones", "programa-avanzado-logica-discurso-clinica"],
  )
  assert.equal(isIndividualCourse({ slug: "01-genesis" }), false)
  assert.equal(isIndividualCourse({ slug: "curso-online" }), false)
  assert.equal(isIndividualCourse({ slug: "escucha-clinica-patrones" }), true)
})

test("format real catalog prices and counts without inventing data", () => {
  const paid = course()
  assert.equal(courseRequiresPayment(paid), true)
  assert.equal(coursePriceLabel(paid), "USD 15")
  assert.equal(coursePriceSuffix(paid), "pago único")
  assert.equal(courseLessonCount(paid), 2)
  assert.equal(courseDurationLabel(paid), "30 min")

  const free = course({ slug: "free", isFree: true, priceAmount: null })
  assert.equal(courseRequiresPayment(free), false)
  assert.equal(coursePriceLabel(free), "Gratis")
  assert.equal(coursePriceSuffix(free), "")

  const monthly = course({ priceAmount: "20", billingInterval: "monthly" })
  assert.equal(coursePriceLabel(monthly), "USD 20")
  assert.equal(coursePriceSuffix(monthly), "/mes")

  const advanced = course({ priceAmount: 40, priceCurrency: "usd" })
  assert.equal(coursePriceLabel(advanced), "USD 40")
})

test("catalog fetch filters the Hub response and degrades on failure", async () => {
  const originalFetch = globalThis.fetch

  try {
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          courses: [
            course({ id: "block", slug: "01-genesis" }),
            course({ id: "individual", slug: "escucha-clinica-patrones" }),
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      )) as typeof fetch

    const result = await getAcademyCatalog()
    assert.equal(result.error, false)
    assert.deepEqual(result.courses.map((item) => item.slug), ["escucha-clinica-patrones"])

    globalThis.fetch = (async () => new Response("hub down", { status: 503 })) as typeof fetch
    const failed = await getAcademyCatalog()
    assert.equal(failed.error, true)
    assert.deepEqual(failed.courses, [])

    globalThis.fetch = (async () => {
      throw new Error("network")
    }) as typeof fetch
    const offline = await getAcademyCatalog()
    assert.equal(offline.error, true)
    assert.deepEqual(offline.courses, [])
  } finally {
    globalThis.fetch = originalFetch
  }
})
