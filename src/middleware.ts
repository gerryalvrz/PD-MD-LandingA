import { NextResponse, type NextRequest } from "next/server"
import { CANONICAL_SITE_URL } from "@/content/landing"
import { getHubRewriteOrigin } from "@/lib/academy/hub-rewrites"
import { isVercelAppHost } from "@/lib/site-url"

/**
 * - Production *.vercel.app → permanent redirect to academia.motusdao.org
 * - Preview *.vercel.app → noindex (keep shareable preview URLs)
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // Vercel serves its own static 404 before Next.js afterFiles rewrites for
  // `/_next/*`. Proxy Hub assets from the middleware so rewritten Academy
  // pages can load their JS/CSS/fonts. Landing assets live under
  // `/landing-static/_next/*` and never hit this branch.
  if (pathname.startsWith("/_next/")) {
    const hubAsset = new URL(pathname + search, getHubRewriteOrigin())
    return NextResponse.rewrite(hubAsset)
  }

  const host = request.headers.get("host")
  if (!isVercelAppHost(host)) {
    return NextResponse.next()
  }

  if (process.env.VERCEL_ENV === "production") {
    const canonical = new URL(pathname + search, CANONICAL_SITE_URL)
    return NextResponse.redirect(canonical, 308)
  }

  const response = NextResponse.next()
  response.headers.set("X-Robots-Tag", "noindex, nofollow")
  return response
}

export const config = {
  matcher: ["/((?!landing-static/).*)"],
}
