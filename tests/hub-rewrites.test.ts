import assert from "node:assert/strict"
import { test } from "node:test"
import {
  HUB_API_ROUTES,
  buildHubRewrites,
} from "../src/lib/academy/hub-rewrites.ts"

const ORIGIN = "https://hub.example.test"

test("routes Academy pages, assets, and minimal APIs to the Hub", () => {
  const rewrites = buildHubRewrites(ORIGIN)
  const all = [...rewrites.beforeFiles, ...rewrites.afterFiles]
  const destination = (source: string) => all.find((rule) => rule.source === source)?.destination

  assert.equal(destination("/academia"), `${ORIGIN}/academia`)
  assert.equal(destination("/academia/:path+"), `${ORIGIN}/academia/:path+`)
  assert.equal(destination("/_next/:path+"), `${ORIGIN}/_next/:path+`)
  assert.equal(destination("/academy/:path+"), `${ORIGIN}/academy/:path+`)
  assert.equal(destination("/api/courses"), `${ORIGIN}/api/courses`)
  assert.equal(destination("/api/academy/:path+"), `${ORIGIN}/api/academy/:path+`)
  assert.equal(destination("/api/auth/me"), `${ORIGIN}/api/auth/me`)
  assert.equal(destination("/api/auth/academy-account"), `${ORIGIN}/api/auth/academy-account`)
  assert.equal(
    destination("/api/auth/academy-account/challenge"),
    `${ORIGIN}/api/auth/academy-account/challenge`,
  )
  assert.equal(destination("/api/enrollments"), `${ORIGIN}/api/enrollments`)
  assert.equal(destination("/api/stripe/checkout-session"), `${ORIGIN}/api/stripe/checkout-session`)
  assert.equal(destination("/api/stripe/checkout-status"), `${ORIGIN}/api/stripe/checkout-status`)
  assert.equal(destination("/api/fx/usd-mxn"), `${ORIGIN}/api/fx/usd-mxn`)

  assert.equal(
    rewrites.beforeFiles.find((rule) => rule.source === "/landing-static/_next/:path+")?.destination,
    "/_next/:path+",
  )
})

test("never exposes Hub admin, clinical, or non-Academy routes through Academia", () => {
  const forbidden = [
    "/api/admin",
    "/api/admin/:path+",
    "/api/clinical-summary",
    "/api/clinical-summary/:path+",
    "/api/psychat",
    "/api/psm",
    "/api/stripe/webhook",
    "/api/stripe/connect",
    "/api/auth/wallets",
    "/api/auth/wallets/:path+",
    "/api/enrollments/:path+",
    "/api/onboarding/:path+",
    "/api/:path+",
  ]
  const rewrites = buildHubRewrites(ORIGIN)
  const sources = [...rewrites.beforeFiles, ...rewrites.afterFiles].map((rule) => rule.source)
  const allowedApiRoutes = new Set<string>(HUB_API_ROUTES)

  for (const route of forbidden) {
    assert.equal(sources.includes(route), false, `${route} must not be proxied`)
  }
  for (const source of sources.filter((item) => item.startsWith("/api/"))) {
    assert.equal(allowedApiRoutes.has(source), true, `${source} is not on the API allowlist`)
  }
  assert.equal(sources.some((source) => source === "/admin" || source === "/admin/:path+"), false)
})
