# Academia standalone — landing ↔ Hub routing contract

> Slice: **M4-A1-A** (landing repo `PD-MD-LandingA`) · Source of truth: [M4 Academy launch](https://github.com/Motus-DAO/motusdao-hub/blob/main/specs/m4-academy-launch.md)
> Project: Vercel `pd-md-landing-a` → `academia.motusdao.org`
> Hub (LMS, auth, checkout, DB): `motusdao-hub` → `app.motusdao.org`
> Integrated baseline: Hub Slice B `63b1d6d` + Hub Slice A `69f641b` deployed at `app.motusdao.org` on 2026-12-16; landing main `839005e` deployed successfully.

This repository only owns the commercial landing and the routing that puts the Hub's Academy surface on the Academia domain. It does not duplicate the LMS, database, auth backend, or Stripe checkout.

## Route and asset map

| Public URL on `academia.motusdao.org` | Served by | Notes |
|---|---|---|
| `/` | Landing repo | Server-fetches the Hub public catalog and presents published individual courses. |
| `/academia` | Hub via rewrite | Hub catalog/discovery page. |
| `/academia/mis-cursos` | Hub via rewrite | Authenticated learner dashboard: purchased courses, progress and next lesson. `#mis-cursos` redirects here for old links. |
| `/academia/<slug>` | Hub via rewrite | Hub course detail and purchase flow (`PublicCourseDetail`). |
| `/academia/<slug>/leccion/<lesson>` | Hub via rewrite | Existing learner player and progress. |
| `/academia/mi-cuenta` | Hub via rewrite | Authenticated Academy account: profile photo, editable name, account email, appearance, purchases/receipts and logout. Uses the Hub session; no wallets, MNS, clinical data or Web3 settings. |
| `/academia/activar` | Hub via rewrite | Guest Checkout claim/recovery: opens from the post-payment email, verifies the wallet session once and attaches the paid course to the account. Resend form recovers a purchase with the Stripe email. |
| `/academia/*?checkout=success|cancelled` | Hub via rewrite | Stripe returns use the browser `Origin`, so the URL stays on Academia. |
| `/academia` deep links and RSC requests | Hub via rewrite | URL stays on the Academia domain. |
| `/_next/*` | Hub via middleware | Hub JS/CSS/fonts. Remote image requests use Vercel's optimizer on the landing project and are validated against its `images.remotePatterns`. The landing uses `/landing-static/_next/*` (`assetPrefix`) to avoid the namespace collision. |
| `/landing-static/_next/*` | Landing repo | Landing assets; rewritten internally by `beforeFiles`. |
| `/academy/*`, `/manifest.json`, `/icon.svg`, `/venice-logo.svg`, `/agent.json` | Hub via rewrite | Only Hub public assets required by Academy pages. |
| `/api/courses`, `/api/academy/*` | Hub via rewrite | Public catalog, detail, gated lessons, completion, media. |
| `/api/passport/me` | Hub via rewrite | Session-scoped Motus Passport collection and privacy preference. |
| `/api/auth/me`, `/api/auth/nonce`, `/api/auth/verify`, `/api/auth/logout` | Hub via rewrite | Session login/logout behind the Academy domain. |
| `/api/auth/academy-account`, `/api/auth/academy-account/challenge` | Hub via rewrite | Shared Hub minimal-account setup with verified email code (legacy Academy route names retained). |
| `/api/enrollments` | Hub via rewrite | Enrollment read/write, ownership checked by Hub. |
| `/api/academy/account`, `/api/academy/account/avatar` | Hub via rewrite | Session-scoped Academy account name/purchase summary and avatar upload. |
| `/api/academy/guest-purchases/claim`, `/api/academy/guest-purchases/resend` | Hub via rewrite | Guest Checkout preview/claim and claim-email resend. Covered by the existing `/api/academy/:path+` allowlist; no new rewrite needed. |
| `/api/stripe/status`, `checkout-session`, `checkout-status`, `confirm-checkout`, `subscriptions/cancel` | Hub via rewrite | Existing Stripe flow and legacy monthly cancellation. |
| `/api/fx/usd-mxn` | Hub via rewrite | Currency display data. |
| `/api/leads`, `/api/motty/chat`, `/embed/*`, `/diagnostico`, `/readiness`, legacy docs | Landing repo | Existing landing-only routes remain. |

### Explicitly not proxied

`/admin`, `/api/admin/*`, `/api/auth/wallets/*`, `/api/clinical-summary/*`, `/api/psychat/*`, `/api/psm/*`, `/api/onboarding/*`, `/api/stripe/webhook`, `/api/stripe/connect/*`, `/api/enrollments/*` and any wildcard `/api/*`. The allowlist lives in `src/lib/academy/hub-rewrites.ts` and is covered by `tests/hub-rewrites.test.ts`.

## Mi cuenta routing note

- The landing’s **Mi cuenta** action links to `/academia/mi-cuenta`; the Hub page opens the shared auth modal directly when there is no session.
- The Hub now serves `/academia/mi-cuenta`, `GET|PATCH /api/academy/account` and `POST /api/academy/account/avatar`.
- Both paths are already covered by the existing allowlisted `/academia/:path+` and `/api/academy/:path+` rewrites in `src/lib/academy/hub-rewrites.ts`.
- No landing-repo code, middleware or rewrite change is required for this route; this spec is the documentation update.

## Landing catalog behavior

- `src/lib/academy/catalog.ts` reads `HUB_ORIGIN/api/courses` (default `https://app.motusdao.org`), revalidates every 5 minutes, and degrades to an empty state on failure.
- Progressive route blocks (`01-genesis`, `02-fundamentos`, `03-praxis`, `04-validacion`, `05-portal-clinico` and legacy aliases) plus `curso-online` are filtered out of the public course offer. They remain reachable by old URLs through the Hub.
- Prices, lesson counts, durations, instructors, and module titles come only from the Hub API. The landing never invents courses, prices, or availability.
- The public copy does not present Génesis/Fundamentos/Praxis/Portal, membership, PSM registration, or wallet/MNS as steps to buy a course.

## Next.js / Vercel compatibility

- `assetPrefix: "/landing-static"` moves the landing's own `/_next/*` references out of the Hub namespace; Hub pages keep `/_next/*`.
- Vercel serves its static 404 for `/_next/*` before Next.js `afterFiles` rewrites, so `src/middleware.ts` proxies `/_next/*` to the Hub. Landing assets use `/landing-static/*` and are excluded from that middleware branch.
- `images.unoptimized: true` on the landing avoids landing image optimizer usage. Hub pages emit `/_next/image` URLs through the rewrite; Vercel validates the remote source against the landing project's `images.remotePatterns` (mirroring the Hub's Supabase and `i.postimg.cc` hosts). Without those patterns, remote Hub images return `INVALID_IMAGE_OPTIMIZE_REQUEST` on Academia.
- Stripe return URLs are built by the Hub from an allowlisted browser `Origin` header. External rewrites preserve `Origin`, `Cookie`, POST bodies, and `Set-Cookie` responses on the Academia host-only cookie jar.
- The Hub's nonce route prefers the validated browser `Origin`/`Referer` when issuing SIWE, so requests through Academia get a message for `academia.motusdao.org` while direct Hub requests keep `app.motusdao.org`. This matters because WaaP validates that the SIWE domain matches the requesting site during `personal_sign`; a Hub-domain message on the Academia host is rejected. The session cookie remains host-only on Academia.
- Local preview must run the Hub locally on an allowed local origin, or explicitly add the preview host to `SIWE_ALLOWED_DOMAINS`. Production intentionally does not allow `localhost`; proxying local landing to the production Hub will still fail the WaaP domain check.
- Fonts are self-hosted via `next/font/local` (`src/app/fonts/*.woff2`). This avoids Next 16's Turbopack font-loader failure with `assetPrefix` + `next/font/google` (`next/font/google queries have exactly one entry`) and keeps the default `next build` working in Vercel.
- `HUB_ORIGIN` is a server/build env var. Set it to a Hub preview URL to validate both projects together before production.

## Hub contract for E1 (owned by `motusdao-hub`)

The Hub implements this contract; it is not duplicated in this repo:

1. `/academia` shows published individual courses and hides the progressive route blocks from public navigation.
2. `/academia/<slug>` uses the existing individual-course detail + purchase flow (Slice B), with an Academy-only layout (no Hub sidebar/menu/dashboard).
3. `PublicCourseDetail` sends checkout returns to the browser origin (`https://academia.motusdao.org`), and SIWE allows the Academia host (`SIWE_ALLOWED_DOMAINS` / origin validation).
4. The shared Hub minimal-account setup flow (`/api/auth/academy-account`) and WaaP-first login UI work from the rewritten page; session cookies stay host-only on Academia.
5. Legacy route-block URLs and already-purchased access/progress keep working.

## Verification performed

- `npm test`: all suites pass, including new catalog filtering/price and rewrite allowlist tests.
- `npx tsc --noEmit`: pass.
- `npm run build`: pass (Next 16 default Turbopack build with local fonts).
- Lint on every changed/new file: 0 errors (only the repo's existing `no-img-element` warnings). The full-repo `npm run lint` still reports pre-existing React Compiler rule errors in untouched legacy files (`diagnostico`, `readiness`, `gracias`, `share`, `ui/*`, `MottyAvatar`); those existed on baseline `5017f52`.
- Local smoke with `next start` against the deployed Hub:
  - `/` renders the new course catalog, course links, and `/landing-static/_next/*` assets.
  - `/academia` through the rewrite renders the Academy shell (Catálogo, Mis cursos, Iniciar sesión), the 5 published individual courses, and no progressive route blocks or Hub sidebar.
  - `/academia/escucha-clinica-patrones` renders the course detail with “Contenido del curso” and no legacy Praxis/collection funnel copy; Hub `/_next/static/*` assets resolve.
  - `/academia/escucha-clinica-patrones/leccion/lo-que-escuchas-y-lo-que-agregas` renders the player without the Hub sidebar.
  - `/api/courses`, `/api/academy/courses/*`, the gated lesson API, `/api/fx/usd-mxn`, and `/api/stripe/status` proxy correctly; `/api/auth/me` returns 401 when signed out.
  - `/api/admin/stats`, `/api/auth/wallets`, `/api/enrollments/abc`, `/api/stripe/webhook`, `/admin`, `/api/clinical-summary`, and `/api/psychat` return 404 (not proxied).
- Mock-Hub rewrite smoke: cookies, `Origin`, JSON POST bodies, `Set-Cookie`, Hub HTML pages, and Hub `/_next` assets are forwarded correctly. `Origin: https://academia.motusdao.org` is accepted by the Hub auth challenge; a disallowed origin gets 403. Production `GET /api/auth/nonce` through Academia returned a valid message issued for `app.motusdao.org` (allowed) and `URI: https://app.motusdao.org`.
- Production deployment on Vercel (`839005e`): landing `/` and `/academia` served the new copy; 71 referenced landing/Hub asset URLs returned 200; `/academia` showed the 5 individual courses and no progressive route blocks; detail/player rendered in Chrome without the Hub sidebar or failed resources; `/admin`, `/api/admin/stats`, `/api/stripe/webhook`, and `/api/auth/wallets` returned 404.
- Visual smoke in Chrome at 1440px and 390px: landing and catalog render without horizontal overflow. WebKit/Safari mobile was not available in this environment.
- Purchase E2E with a real account/email code/Stripe payment was not run here (no authorized test account or Stripe test environment in this repo); Hub status shows live Stripe keys, so no charge was attempted.

## Rollback

Revert the landing commit; the Hub keeps serving `app.motusdao.org/academia` unchanged. Payments and users are untouched by this repo.
