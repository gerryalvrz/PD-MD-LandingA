import assert from "node:assert/strict"
import { test } from "node:test"
import {
  ACADEMY_ACCOUNT_ACTION,
  ACADEMY_FAQS,
  ACADEMY_META,
} from "../src/content/academy.ts"

test("Mi cuenta opens the authenticated account surface", () => {
  assert.equal(ACADEMY_ACCOUNT_ACTION.label, "Mi cuenta")
  assert.equal(ACADEMY_ACCOUNT_ACTION.href, "/academia/mi-cuenta")
})

test("Academy copy describes login-first purchase with Stripe", () => {
  assert.match(ACADEMY_META.description, /Google o correo/i)
  assert.match(ACADEMY_META.description, /Stripe/i)
  const purchaseFaq = ACADEMY_FAQS.find((item) => item.question === "¿Cómo compro un curso?")
  assert.ok(purchaseFaq)
  assert.match(purchaseFaq.answer, /«Comprar curso»/)
  assert.match(purchaseFaq.answer, /Google o correo/i)
  assert.match(purchaseFaq.answer, /Stripe/i)
  assert.match(purchaseFaq.answer, /Face ID o Touch ID/i)
  assert.doesNotMatch(purchaseFaq.answer, /sin crear cuenta/i)
  assert.doesNotMatch(purchaseFaq.answer, /cuenta mínima/i)
})
