import { DEFAULT_HUB_ORIGIN } from "./catalog.ts"

export type HubRewrite = {
  source: string
  destination: string
}

/**
 * Hub APIs the Academy surface strictly needs for login, purchase, access,
 * progress, and currency display. Do not widen this list to `/api/*`: admin,
 * clinical, payments (non-Academy), and webhooks must never be exposed through
 * academia.motusdao.org.
 */
export const HUB_API_ROUTES = [
  "/api/courses",
  "/api/academy/:path+",
  "/api/passport/me",
  "/api/fx/usd-mxn",
  "/api/auth/me",
  "/api/auth/nonce",
  "/api/auth/verify",
  "/api/auth/logout",
  "/api/auth/academy-account",
  "/api/auth/academy-account/challenge",
  "/api/enrollments",
  "/api/stripe/status",
  "/api/stripe/checkout-session",
  "/api/stripe/confirm-checkout",
  "/api/stripe/checkout-status",
  "/api/stripe/subscriptions/cancel",
] as const

/** Hub-only public assets needed by the rewritten Academy pages. */
export const HUB_PUBLIC_ASSET_ROUTES = [
  "/academy/:path+",
  "/manifest.json",
  "/icon.svg",
  "/venice-logo.svg",
  "/agent.json",
] as const

function withOrigin(origin: string, path: string): string {
  return `${origin}${path}`
}

export function getHubRewriteOrigin(): string {
  const raw = process.env.HUB_ORIGIN || process.env.NEXT_PUBLIC_HUB_ORIGIN || DEFAULT_HUB_ORIGIN
  return raw.replace(/\/$/, "")
}

/**
 * Multi-zone routing for the independent Academy domain.
 *
 * - Landing assets live under `/landing-static/_next/*` (assetPrefix), so the
 *   Hub can keep its own `/_next/*` asset namespace on the same domain.
 * - `/academia` and its subroutes are served by the Hub without exposing
 *   Hub navigation, admin, or clinical APIs.
 * - Only the allowlisted Hub APIs are proxied.
 */
export function buildHubRewrites(origin: string = getHubRewriteOrigin()): {
  beforeFiles: HubRewrite[]
  afterFiles: HubRewrite[]
} {
  const normalized = origin.replace(/\/$/, "")

  return {
    beforeFiles: [
      // Serves the landing's own hashed assets at the assetPrefix path.
      {
        source: "/landing-static/_next/:path+",
        destination: "/_next/:path+",
      },
    ],
    afterFiles: [
      // Hub runtime assets (JS/CSS/fonts/image optimizer).
      {
        source: "/_next/:path+",
        destination: withOrigin(normalized, "/_next/:path+"),
      },
      ...HUB_PUBLIC_ASSET_ROUTES.map((path) => ({
        source: path,
        destination: withOrigin(normalized, path),
      })),
      ...HUB_API_ROUTES.map((path) => ({
        source: path,
        destination: withOrigin(normalized, path),
      })),
      // Academy catalog, course detail, checkout return, and learner player.
      {
        source: "/academia",
        destination: withOrigin(normalized, "/academia"),
      },
      {
        source: "/academia/:path+",
        destination: withOrigin(normalized, "/academia/:path+"),
      },
    ],
  }
}
