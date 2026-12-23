# ESA Next.js Hybrid Rendering Template

A zero-config hybrid rendering reference template built with Next.js 16 (App Router) and React 19 for Alibaba Cloud ESA Pages.

## Routes Included

| Route | Strategy | Mechanism |
| --- | --- | --- |
| `/` | SSG | Static overview and route matrix |
| `/ssg` | SSG | `export const dynamic = "force-static"` |
| `/isr` | ISR | `export const revalidate = 10` (time-based revalidation) |
| `/ssr` | SSR | `export const dynamic = "force-dynamic"`, async `headers()` and `searchParams` |
| `/streaming` | Streaming | Staggered async Server Components wrapped in React `<Suspense>` |
| `/image` | Image | `next/image` (`/_next/image`) proxied to ESA image optimization |
| `/api-demo` | API Routes | Interactive client workbench for `GET /api/time` and `POST /api/echo` |
| `/actions` | Server Actions | `"use server"` form mutations with React 19 `useActionState` and `cookies()` |

## Development

Use Node.js 22 or newer.

```bash
npm ci
npm run dev
```

## Build and preview locally

```bash
npm run build
npm start
```
