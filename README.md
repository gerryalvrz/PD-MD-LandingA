# MotusDAO Academia landing

Commercial landing and routing shell for `academia.motusdao.org`.

- The landing (`/`) lists published **individual courses** from the Hub public catalog. It never invents courses, prices, or availability.
- `/academia*` pages, the learner player, and the minimal Academy/checkout APIs are proxied to `motusdao-hub` through explicit Next.js rewrites.
- The LMS, auth/session backend, Prisma DB, storage, Stripe checkout, and admin remain in `motusdao-hub`.
- Routing contract and verification: [`specs/academy-standalone-routing.md`](specs/academy-standalone-routing.md).

## Environment

- `HUB_ORIGIN` — Hub origin used for the landing-side catalog fetch and rewrites. Defaults to `https://app.motusdao.org`. Set it to a Hub preview URL when testing both projects together.
- `NEXT_PUBLIC_SITE_URL` — optional canonical site override.
- Existing Motty/PostHog/Convex variables remain unchanged.

## Local checks

```bash
npm run dev
npm test
npx tsc --noEmit
npm run build
```

Production builds use `next build --webpack` (Next 16 Turbopack font loader + `assetPrefix` workaround).

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
