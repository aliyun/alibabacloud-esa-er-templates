# ESA SvelteKit Hybrid Rendering Template

Full-stack hybrid rendering reference template built with **SvelteKit 3.5**, **Svelte 5**, **Tailwind CSS v4**, and **`@alicloud-esa/sveltekit`** for Alibaba Cloud ESA Pages.

## Routes

| Route | Mode | Mechanism |
| --- | --- | --- |
| `/` | SSG | `export const prerender = true` overview + quick `/api/time` probe |
| `/ssg` | SSG | Build-time prerendered HTML & `/__data.json` served as static assets |
| `/isr` | ISR (Route) | `export const config = { isr: { expiration: 10, swr: 60, tags: ['isr-demo'] } }` + live cache headers inspector |
| `/isr-route` | ISR (Adapter) | Centralized `esa({ isr: { routes: { '/isr-route': { maxAge: 10, swr: 60, tags: ['isr-route-demo'] } } } })` + live cache headers inspector |
| `/ssr` | SSR | Per-request `+page.server.ts` with headers, `?name=` query reflection & `event.platform.esa` |
| `/streaming` | Streaming | Unawaited nested Promises streamed into Svelte `{#await}` blocks |
| `/api-demo` | API | `GET /api/time` and `POST /api/echo` (`+server.ts`) with custom `x-esa-template` header rule |
| `/actions` | Actions | SvelteKit Form Actions (`use:enhance`, CSRF origin check, `HttpOnly` cookie persistence) |

## Local development

```bash
npm install
npm run dev -- --port 3004
```

Run `npm run build` to create a production build.
