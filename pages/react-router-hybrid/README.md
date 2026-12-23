# ESA React Router Hybrid Rendering Template

Zero-config full-stack hybrid rendering reference template built with **React Router 8.5**, **React 19**, **Vite 8**, and **Tailwind CSS v4**. It requires no `@alicloud-esa/*` runtime dependencies.

## Routes

| Route | Mode | Mechanism |
| --- | --- | --- |
| `/` | SSG | `prerender: ['/', '/ssg']` in `react-router.config.ts` + quick `/api/time` probe |
| `/ssg` | SSG | Build-time prerendered HTML & `ssg.data` served as static assets |
| `/isr` | ISR | Header-driven ISR (`CDN-Cache-Control` + `Cache-Tag: isr-demo`) co-caching HTML & `/isr.data` + live cache headers inspector |
| `/ssr` | SSR | Per-request `loader` inspecting request headers and `?name=` query parameters |
| `/streaming` | Streaming | Deferred loader Promises rendered via `<Suspense>` + `<Await>` |
| `/api-demo` | API | Resource routes `GET /api/time` and `POST /api/echo` |
| `/actions` | Actions | React Router `loader` + `action` + `useFetcher` with `HttpOnly` `createCookie` persistence |

## Local development

```bash
npm install
npm run dev -- --port 3005
```

Run `npm run build` to create a production build.
