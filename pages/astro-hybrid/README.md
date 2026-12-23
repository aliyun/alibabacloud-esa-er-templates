# ESA Astro Hybrid Rendering Template

A hybrid rendering reference template built with Astro 7 and `@alicloud-esa/astro` for Alibaba Cloud ESA Pages.

## Routes Included

| Route | Strategy | Mechanism |
| --- | --- | --- |
| `/` | SSG | Default static prerendering with inline API probe |
| `/ssg` | SSG | Build-time static HTML output |
| `/isr` | ISR (Cache) | Astro 7 native `Astro.cache.set({ maxAge: 10, swr: 60, tags: ["isr-demo"] })` backed by `@alicloud-esa/astro/cache` |
| `/isr-route` | ISR (Route) | Declarative `adapter: esa({ isr: { routes: { "/isr-route": { expiration: 10, swr: 60, tags: ["isr-route-demo"] } } } })` |
| `/ssr` | SSR | `export const prerender = false`, live headers and query parameters |
| `/streaming` | Streaming | Inline HTML streaming chunks + Astro Server Island (`server:defer`) |
| `/image` | Image | `astro:assets` (`/_image`) proxied to ESA image optimization |
| `/api-demo` | API Routes | Interactive workbench for `GET /api/time` and `POST /api/echo` |
| `/session` | Astro Session | Built-in `Astro.session` API with session storage provided by `@alicloud-esa/astro` |

## Development

Use Node.js 22.23.4+ (Node.js 24 recommended).

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```
