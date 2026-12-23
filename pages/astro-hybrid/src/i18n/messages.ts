export type Locale = "en" | "zh";

const en = {
  // Global / Layout
  "site.title": "ESA Astro Hybrid Rendering Template",
  "site.titleWithPage": "{page} · ESA Astro Hybrid Rendering Template",
  "brand.name": "Astro Hybrid",
  "a11y.primaryNav": "Primary",
  "a11y.languageSwitcher": "Language switcher",
  "nav.overview": "Overview",
  "nav.ssg": "SSG",
  "nav.isr": "ISR",
  "nav.isrRoute": "ISR Route",
  "nav.ssr": "SSR",
  "nav.streaming": "Streaming",
  "nav.image": "Image",
  "nav.api": "API",
  "nav.session": "Session",
  "footer.left": "ESA Astro Hybrid Rendering Template · Alibaba Cloud ESA Pages",
  "footer.right": "Astro 7 · @alicloud-esa/astro · Server Islands",

  // Common
  "common.synchronizing": "Synchronizing...",
  "common.loading": "Loading...",
  "common.failed": "Failed",
  "common.secondsShort": "{seconds}s",

  // Overview (index.astro)
  "overview.eyebrowLeft": "ESA Pages",
  "overview.eyebrowRight": "Hybrid rendering",
  "hero.routes": "Explore routes",
  "hero.ssr": "Try SSR",
  "overview.title": "Astro",
  "overview.description":
    "Start with static HTML. Explore on-demand rendering, image optimization and sessions.",
  "overview.metaIndexMode": "Index Mode: Static (SSG)",
  "overview.metaBuilt": "Built UTC:",
  "overview.metaFramework": "Framework: Astro 7.4 · @alicloud-esa/astro Adapter",
  "overview.matrixHeading": "Route Matrix",
  "overview.routesCount": "{count} routes configured",
  "overview.colRoute": "Route",
  "overview.colMode": "Mode",
  "overview.colConfig": "Configuration",
  "overview.colBehavior": "Behavior",
  "overview.colInspect": "Inspect",
  "overview.openLink": "Open →",
  "overview.route.ssg.mode": "SSG",
  "overview.route.ssg.directive": 'output: "static" (default)',
  "overview.route.ssg.summary":
    "Pre-rendered to static HTML at build time with zero server runtime execution.",
  "overview.route.isr.mode": "ISR (Cache)",
  "overview.route.isr.summary":
    "On-demand route backed by @alicloud-esa/astro/cache via Astro.cache.set() for 10-second ISR with 60-second SWR.",
  "overview.route.isrRoute.mode": "ISR (Route)",
  "overview.route.isrRoute.summary":
    "Declarative ISR configured centrally in astro.config.mjs via esa({ isr: { routes } }) with zero page-level cache code.",
  "overview.route.ssr.mode": "SSR",
  "overview.route.ssr.summary":
    "Rendered dynamically per request with incoming header and query parameter inspection.",
  "overview.route.streaming.mode": "Streaming",
  "overview.route.streaming.summary":
    "Combines native top-to-bottom HTML streaming with an out-of-band Astro Server Island.",
  "overview.route.image.mode": "Image",
  "overview.route.image.summary":
    "Tests WebP resizing for remote URLs and static imports alongside direct public/ relative paths.",
  "overview.route.api.mode": "API Routes",
  "overview.route.api.summary":
    "Interactive bench for GET /api/time and POST /api/echo with latency and SHA-256 checks.",
  "overview.route.session.mode": "Astro Session",
  "overview.route.session.summary":
    "Cookie-backed server session state storing visit counters, operator preferences, and notes.",
  "overview.probeHeading": "Live Runtime Probe",
  "overview.probeDescBefore": "Verify on-demand endpoint execution against",
  "overview.probeDescAfter": "with zero client framework overhead.",
  "overview.probeButton": "Ping /api/time",
  "overview.probeRequesting": "Requesting...",
  "overview.probeServerUtc": "Server UTC",
  "overview.probeRequestId": "Request ID",
  "overview.probeRuntime": "Runtime",
  "overview.probeRoundTrip": "Round Trip",
  "overview.probeError": "Error: {message}",
  "overview.probeRequestFailed": "Request failed",

  // SSG (ssg.astro)
  "ssg.pageTitle": "SSG · Static Site Generation",
  "ssg.badge": "SSG",
  "ssg.directive": 'output: "static" (default prerendered)',
  "ssg.title": "Static Site Generation",
  "ssg.descBefore": "Rendered once during",
  "ssg.descAfter":
    ". In production, reloading this route serves the exact static HTML artifact while the browser clock below measures time elapsed since build.",
  "ssg.generatedAt": "Generated At (UTC)",
  "ssg.buildToken": "Build Token",
  "ssg.clientJs": "Client JS Payload",
  "ssg.clientJsValue": "Minimal clock script only",
  "ssg.clockTitle": "Browser Clock vs. Static Build",
  "ssg.ageLabel": "Age of static HTML",
  "ssg.characteristicsHeading": "Astro Static Output Characteristics",
  "ssg.profile1.layer": "Prerendered HTML",
  "ssg.profile1.config": "Default in output: 'static'",
  "ssg.profile1.note":
    "Zero JS shipped unless an explicit script or island is attached.",
  "ssg.profile2.layer": "Hashed Assets",
  "ssg.profile2.config": "/_astro/* immutable",
  "ssg.profile2.note":
    "Served directly from edge storage without invoking the server adapter.",
  "ssg.profile3.layer": "Selective Hydration",
  "ssg.profile3.config": "Per-route prerender = false",
  "ssg.profile3.note":
    "Only dynamic routes execute inside the server runtime.",

  // ISR (isr.astro)
  "isr.pageTitle": "ISR · Astro.cache Edge Revalidation",
  "isr.badge": "ISR · Astro.cache (10s)",
  "isr.title": "Incremental Static Regeneration",
  "isr.description":
    "Astro.cache.set() keeps this page fresh for 10 seconds. For the next 60 seconds, a request can return the previous snapshot while the page refreshes in the background.",
  "isr.cachedSnapshot": "Cached Snapshot (UTC)",
  "isr.generationId": "Generation ID",
  "isr.sharedCacheTtl": "Shared Cache TTL",
  "isr.sharedCacheTtlValue": "10 seconds",
  "isr.windowTitle": "Edge Cache Freshness Window",
  "isr.elapsedAge": "Elapsed Age",
  "isr.cacheState": "Cache State",
  "isr.initialWindow": "10s window",
  "isr.statusFresh": "Fresh ({elapsed}s / {ttl}s)",
  "isr.statusExpired": "Expired ({elapsed}s / {ttl}s) — reload to revalidate",
  "isr.headersHeading": "Astro.cache Policy & Edge Headers",
  "isr.headersNote":
    "The @alicloud-esa/astro adapter applies this policy to the edge cache. To refresh the page on demand, configure ESA_REVALIDATE_TOKEN on ESA Pages and send an authenticated POST request to /__esa_revalidate.",
  "isr.inspectorHeading": "Live Cache Response Headers",
  "isr.inspectorSubtitle":
    "Fetches the current route with the page’s cookies, bypassing the browser cache, and prints cache-related HTTP response headers here and to the browser console.",
  "isr.inspectorProbeButton": "Fetch Cache Headers",
  "isr.inspectorProbing": "Probing...",
  "isr.inspectorClear": "Clear",
  "isr.inspectorNotPresent": "(not present)",
  "isr.inspectorSnapshotId": "Snapshot",
  "isr.inspectorHistoryHeading": "Recent Probe Log ({count})",
  "isr.inspectorError": "Failed to inspect response headers",
  "isr.switchToRoute": "Compare: esa({ isr.routes }) →",

  // Declarative ISR (isr-route.astro)
  "isrRoute.pageTitle": "ISR · Adapter isr.routes",
  "isrRoute.badge": "ISR · esa({ isr.routes })",
  "isrRoute.title": "Declarative Route ISR (adapter isr.routes)",
  "isrRoute.description":
    "This route uses the same cache policy as the Astro.cache example. The 10-second TTL, 60-second stale-while-revalidate window and cache tag are defined in astro.config.mjs using esa({ isr: { routes } }).",
  "isrRoute.switchToCache": "Compare: Astro.cache.set() →",
  "isrRoute.configHeading": "Adapter Declarative ISR Config",
  "isrRoute.configNote":
    "The @alicloud-esa/astro adapter caches the HTML for /isr-route and sets CDN-Cache-Control, Cache-Control and Cache-Tag. To refresh on demand, use cache.invalidate() or send an authenticated POST request to /__esa_revalidate with ESA_REVALIDATE_TOKEN.",

  // SSR (ssr.astro)
  "ssr.pageTitle": "SSR · Server-Side Rendering",
  "ssr.badge": "SSR",
  "ssr.title": "Server-Side Rendering",
  "ssr.descBefore": "Rendered dynamically on every request via",
  "ssr.descAfter":
    ". Reload to confirm the Request ID and UTC timestamp regenerate immediately.",
  "ssr.renderedAt": "Rendered At (UTC)",
  "ssr.requestId": "Request ID",
  "ssr.serverRuntime": "Server Runtime",
  "ssr.queryHeading": "Query Parameter Reflection",
  "ssr.reset": "Reset",
  "ssr.queryEmpty":
    "No query parameters supplied. Click a preset above or append ?key=value to the URL.",
  "ssr.headersHeading": "Incoming Request Headers",
  "ssr.headerMissing": "(not present)",

  // Streaming (streaming.astro + StreamedChunk.astro + DeferredIsland.astro)
  "streaming.pageTitle": "Streaming · HTML Stream & Server Islands",
  "streaming.badge": "Streaming + Server Islands",
  "streaming.directive": "Astro HTML streaming · server:defer",
  "streaming.title": "Progressive HTML Streaming & Server Islands",
  "streaming.descPart1": "The document header flushed at",
  "streaming.descPart2":
    ". Stages 01 and 02 stream inline in document order as their async promises settle; Stage 03 renders out-of-band as an Astro Server Island (",
  "streaming.descPart3": ") with an immediate fallback placeholder.",
  "streaming.stage1.number": "01 · STREAMED CHUNK",
  "streaming.stage1.title": "Async Component #1",
  "streaming.stage2.number": "02 · STREAMED CHUNK",
  "streaming.stage2.title": "Async Component #2",
  "streaming.rowMechanism": "Mechanism",
  "streaming.rowMechanismValue": "Inline HTML Stream",
  "streaming.rowDelay": "Simulated Delay",
  "streaming.rowRuntime": "Server Runtime",
  "streaming.stage3.number": "03 · SERVER ISLAND",
  "streaming.stage3.fallbackLoading": "Loading deferred island (~1600 ms)...",
  "streaming.stage3.title": "Deferred Component (server:defer)",
  "streaming.islandRenderId": "Island Render ID",
  "streaming.islandDelay": "Simulated Delay",
  "streaming.islandDelayValue": "{delayMs} ms (out-of-band fetch)",
  "streaming.islandVisits": "Session Visits Read",
  "streaming.islandVisitsValue": "{visits} recorded on /session",

  // Image (image.astro)
  "image.pageTitle": "Image Optimization",
  "image.badge": "IMAGE · astro:assets",
  "image.endpointNote": "Endpoint: /_image (on-demand)",
  "image.title": "Image Optimization",
  "image.descPart1": "Demonstrates Astro",
  "image.descPart2": "on-demand transformation through",
  "image.descPart3":
    "(WebP transcoding and resizing) across remote HTTPS images, static ES imports from",
  "image.descPart4": ", and direct relative paths from",
  "image.descPart5": ".",
  "image.card1.title": "01 · Remote Image",
  "image.card1.desc1": "External HTTPS PNG (1004 × 986) authorized in",
  "image.card1.desc2":
    ", resized to 640 × 629 and converted to WebP at quality 75 via",
  "image.card1.desc3": ".",
  "image.card2.title": "02 · Static Import",
  "image.card2.desc1": "Imported from",
  "image.card2.desc2": "(1280 × 800), fingerprinted under",
  "image.card2.desc3": "and converted to 640 × 400 WebP at request time.",
  "image.card3.title": "03 · Relative Path",
  "image.card3.desc1": "Referenced via",
  "image.card3.desc2": "(1280 × 800). In Astro,",
  "image.card3.desc3": "relative paths bypass",
  "image.card3.desc4": "and serve the static file directly.",
  "image.telemetryOriginal": "Original",
  "image.telemetryDecoded": "Decoded",
  "image.telemetryRendered": "Rendered (CSS)",
  "image.telemetrySize": "Format / Size",
  "image.telemetryUrl": "Resolved URL",
  "image.resize.eyebrow": "SAME-IMAGE RESIZE COMPARISON",
  "image.resize.heading": "Resize Effect (64px → 256px → 640px)",
  "image.resize.desc":
    "Uses the same 1280 × 800 source PNG at three target widths (quality 75, WebP), rendered at raw pixel dimensions without CSS scaling.",
  "image.resize.tier1": "Small · 64 × 40",
  "image.resize.tier2": "Medium · 256 × 160",
  "image.resize.tier3": "Large · 640 × 400",
  "image.quality.eyebrow": "SAME-IMAGE QUALITY COMPARISON",
  "image.quality.heading": "Quality Effect (q=5 vs q=50 vs q=95)",
  "image.quality.desc":
    "Same 1280 × 800 source resized to 256 × 160 WebP across three quality levels, placed side by side at raw pixel dimensions.",
  "image.quality.zoomOff": "1× Normal",
  "image.quality.zoomOn": "2.5× Detail Zoom",
  "image.quality.tierLow": "Low · quality=5",
  "image.quality.tierMid": "Balanced · quality=50",
  "image.quality.tierHigh": "High · quality=95",
  "image.matrixHeading": "Optimization Matrix",
  "image.colSourceType": "Source Type",
  "image.colInput": "Input",
  "image.colEndpoint": "Endpoint",
  "image.colNotes": "Notes",
  "image.row1.source": "Remote URL",
  "image.row1.notes": "Authorized by image.remotePatterns, converted to WebP",
  "image.row2.source": "Static Import",
  "image.row2.notes": "Hashed /_astro asset, resized & transcoded to WebP",
  "image.row3.source": "Relative Path",
  "image.row3.endpoint": "Direct static",
  "image.row3.notes": "Astro serves public/ assets verbatim without /_image",

  // API Demo (api-demo.astro)
  "api.pageTitle": "API · Server Endpoints",
  "api.badge": "API Endpoints",
  "api.title": "Astro Server API Endpoints",
  "api.descPart1": "Send live HTTP requests to on-demand Astro endpoints (",
  "api.descPart2":
    "). Inspect round-trip latency, response headers, and server-computed SHA-256 digests.",
  "api.getTag": "Query Inspection",
  "api.getDesc":
    "Returns live server UTC time, unix milliseconds, Node version, and a fresh per-request identifier.",
  "api.getLabel": "label query parameter",
  "api.getButton": "Send GET Request",
  "api.postTag": "JSON + SHA-256 Digest",
  "api.postDesc":
    "Parses a JSON body on the server, computes its SHA-256 digest via Web Crypto, and echoes the payload.",
  "api.postLabel": "JSON request body",
  "api.postButton": "Send POST Request",
  "api.inspectorHeading": "Response Inspector",
  "api.inspectorEmpty":
    "Send a GET or POST request above to inspect the live server response.",
  "api.historyHeading": "Recent Calls",
  "api.networkError": "Network error",

  // Session (session.astro)
  "session.pageTitle": "Session · Astro Built-in Sessions",
  "session.badge": "Astro.session",
  "session.title": "Astro Built-in Server Sessions",
  "session.descPart1": "Demonstrates Astro's native",
  "session.descPart2":
    "storage API. Only an opaque session ID cookie travels to the browser while state remains on the server. Reload this page to watch the visit counter increment.",
  "session.httpsNotice":
    "Use HTTPS on the deployed site. Over HTTP, form submissions may be rejected and the browser cannot save the secure session cookie.",
  "session.feedbackReset":
    "Previous session destroyed. A fresh session has been initialized for this browser.",
  "session.feedbackProfile":
    "Session profile updated for {displayName} ({role}).",
  "session.feedbackNote": "Note appended to server session.",
  "session.feedbackEmptyNote": "Enter note text before submitting.",
  "session.visitsLabel": "Session Visits",
  "session.profileLabel": "Session Profile",
  "session.rolePrefix": "role:",
  "session.lastMutation": "Last Mutation (UTC)",
  "session.notModified": "Not modified yet",
  "session.updateProfileHeading": "Update Session Profile",
  "session.displayName": "Display Name",
  "session.role": "Role",
  "session.role.viewer": "viewer",
  "session.role.editor": "editor",
  "session.role.reviewer": "reviewer",
  "session.role.admin": "admin",
  "session.saveProfile": "Save Profile to Session",
  "session.appendNoteHeading": "Append Session Note",
  "session.noteText": "Note Text",
  "session.notePlaceholder":
    "e.g. Verified session persistence across page reloads",
  "session.addNote": "Add Note",
  "session.storedNotes": "Stored Notes ({count}/8)",
  "session.destroySession": "Destroy Session",
  "session.notesEmpty": "No notes recorded in this session yet.",
  "session.payloadHeading": "Server Session Payload",
} as const;

export type MessageKey = keyof typeof en;

const zh: Record<MessageKey, string> = {
  // Global / Layout
  "site.title": "ESA Astro 混合渲染模板",
  "site.titleWithPage": "{page} · ESA Astro 混合渲染模板",
  "brand.name": "Astro 混合渲染",
  "a11y.primaryNav": "主导航",
  "a11y.languageSwitcher": "语言切换",
  "nav.overview": "概览",
  "nav.ssg": "SSG",
  "nav.isr": "ISR",
  "nav.isrRoute": "路由 ISR",
  "nav.ssr": "SSR",
  "nav.streaming": "流式渲染",
  "nav.image": "图片优化",
  "nav.api": "API",
  "nav.session": "会话状态",
  "footer.left": "ESA Astro 混合渲染模板 · 阿里云 ESA Pages",
  "footer.right": "Astro 7 · @alicloud-esa/astro · 服务端群岛",

  // Common
  "common.synchronizing": "同步中...",
  "common.loading": "加载中...",
  "common.failed": "加载失败",
  "common.secondsShort": "{seconds} 秒",

  // Overview (index.astro)
  "overview.eyebrowLeft": "ESA Pages",
  "overview.eyebrowRight": "混合渲染",
  "hero.routes": "浏览路由",
  "hero.ssr": "体验 SSR",
  "overview.title": "Astro",
  "overview.description":
    "从静态 HTML 出发，体验按需渲染、图片优化与会话管理。",
  "overview.metaIndexMode": "首页模式：静态预渲染 (SSG)",
  "overview.metaBuilt": "构建时间 (UTC)：",
  "overview.metaFramework": "框架：Astro 7.4 · @alicloud-esa/astro 适配器",
  "overview.matrixHeading": "路由矩阵",
  "overview.routesCount": "已配置 {count} 个路由",
  "overview.colRoute": "路由",
  "overview.colMode": "模式",
  "overview.colConfig": "配置方式",
  "overview.colBehavior": "行为说明",
  "overview.colInspect": "查看",
  "overview.openLink": "打开 →",
  "overview.route.ssg.mode": "SSG",
  "overview.route.ssg.directive": 'output: "static"（默认）',
  "overview.route.ssg.summary":
    "在构建时预渲染为静态 HTML，运行时无需服务端执行。",
  "overview.route.isr.mode": "ISR (Cache)",
  "overview.route.isr.summary":
    "基于 @alicloud-esa/astro/cache 与原生 Astro.cache.set() 实现 10 秒定时 ISR 与 60 秒后台再验证。",
  "overview.route.isrRoute.mode": "ISR (Route)",
  "overview.route.isrRoute.summary":
    "在 astro.config.mjs 中通过 adapter: esa({ isr: { routes } }) 声明式配置 ISR，页面代码零缓存侵入。",
  "overview.route.ssr.mode": "SSR",
  "overview.route.ssr.summary":
    "每次请求动态渲染，实时展示入站请求头与查询参数。",
  "overview.route.streaming.mode": "流式渲染",
  "overview.route.streaming.summary":
    "结合原生自上而下的 HTML 流式输出与带外异步 Astro 服务端群岛。",
  "overview.route.image.mode": "图片优化",
  "overview.route.image.summary":
    "验证远程 URL 与静态导入图片的 WebP 缩放转码，以及 public/ 相对路径直出。",
  "overview.route.api.mode": "API 接口",
  "overview.route.api.summary":
    "GET /api/time 与 POST /api/echo 交互式调试台，支持延迟观测与 SHA-256 校验。",
  "overview.route.session.mode": "Astro 会话",
  "overview.route.session.summary":
    "基于 Cookie 的服务端会话状态，持久化访问计数、操作员偏好与备忘录。",
  "overview.probeHeading": "实时运行时探测",
  "overview.probeDescBefore": "针对",
  "overview.probeDescAfter": "验证按需接口执行，零前端框架开销。",
  "overview.probeButton": "探测 /api/time",
  "overview.probeRequesting": "请求中...",
  "overview.probeServerUtc": "服务端 UTC",
  "overview.probeRequestId": "请求 ID",
  "overview.probeRuntime": "运行时",
  "overview.probeRoundTrip": "往返耗时",
  "overview.probeError": "错误：{message}",
  "overview.probeRequestFailed": "请求失败",

  // SSG (ssg.astro)
  "ssg.pageTitle": "SSG · 静态站点生成",
  "ssg.badge": "SSG",
  "ssg.directive": 'output: "static"（默认预渲染）',
  "ssg.title": "静态站点生成",
  "ssg.descBefore": "在",
  "ssg.descAfter":
    " 构建阶段仅渲染一次。生产环境中刷新本路由会直接返回相同的静态 HTML 产物，下方浏览器时钟用于计量自构建以来经过的时间。",
  "ssg.generatedAt": "生成时间 (UTC)",
  "ssg.buildToken": "构建标识",
  "ssg.clientJs": "客户端 JS 负载",
  "ssg.clientJsValue": "仅包含轻量时钟脚本",
  "ssg.clockTitle": "浏览器时钟 vs. 静态构建",
  "ssg.ageLabel": "静态 HTML 已生成时长",
  "ssg.characteristicsHeading": "Astro 静态输出特性",
  "ssg.profile1.layer": "预渲染 HTML",
  "ssg.profile1.config": "output: 'static' 默认行为",
  "ssg.profile1.note": "除非显式附加脚本或群岛组件，否则下发零 JS。",
  "ssg.profile2.layer": "哈希静态资源",
  "ssg.profile2.config": "/_astro/* 永久缓存",
  "ssg.profile2.note": "直接从边缘存储分发，无需调用服务端适配器。",
  "ssg.profile3.layer": "按需动态渲染",
  "ssg.profile3.config": "单路由 prerender = false",
  "ssg.profile3.note": "仅标记为动态的路由在服务端运行时中执行。",

  // ISR (isr.astro)
  "isr.pageTitle": "ISR · Astro.cache 边缘再验证",
  "isr.badge": "ISR · Astro.cache (10s)",
  "isr.title": "增量静态再生 (ISR)",
  "isr.description":
    "本页通过 Astro.cache.set() 设置缓存策略。缓存的前 10 秒内直接返回当前快照。随后的 60 秒内，访问页面时可先返回旧快照，同时在后台生成新快照。",
  "isr.cachedSnapshot": "缓存快照 (UTC)",
  "isr.generationId": "生成 ID",
  "isr.sharedCacheTtl": "共享缓存 TTL",
  "isr.sharedCacheTtlValue": "10 秒",
  "isr.windowTitle": "边缘缓存新鲜度窗口",
  "isr.elapsedAge": "已缓存时长",
  "isr.cacheState": "缓存状态",
  "isr.initialWindow": "10 秒窗口",
  "isr.statusFresh": "有效命中（{elapsed} 秒 / {ttl} 秒）",
  "isr.statusExpired": "已过期（{elapsed} 秒 / {ttl} 秒）— 刷新以触发再验证",
  "isr.headersHeading": "Astro.cache 策略与边缘缓存头",
  "isr.headersNote":
    "@alicloud-esa/astro 适配器将此策略应用于边缘缓存。如需按需刷新，请在 ESA Pages 配置 ESA_REVALIDATE_TOKEN，再向 /__esa_revalidate 发送带身份验证的 POST 请求。",
  "isr.inspectorHeading": "实时缓存响应头调试",
  "isr.inspectorSubtitle":
    "对当前路由携带页面 Cookie 发起 GET 请求（绕过浏览器本地缓存），在下方及浏览器 Console 中打印每次请求的缓存相关响应头。",
  "isr.inspectorProbeButton": "探测缓存响应头",
  "isr.inspectorProbing": "探测中...",
  "isr.inspectorClear": "清空",
  "isr.inspectorNotPresent": "（未返回）",
  "isr.inspectorSnapshotId": "快照 ID",
  "isr.inspectorHistoryHeading": "最近请求记录（{count}）",
  "isr.inspectorError": "获取响应头失败",
  "isr.switchToRoute": "对比：esa({ isr.routes }) →",

  // Declarative ISR (isr-route.astro)
  "isrRoute.pageTitle": "ISR · Adapter isr.routes 声明式缓存",
  "isrRoute.badge": "ISR · esa({ isr.routes })",
  "isrRoute.title": "声明式路由 ISR（adapter isr.routes）",
  "isrRoute.description":
    "本页与 Astro.cache 示例采用相同的缓存策略。10 秒缓存有效期、60 秒后台更新窗口和缓存标签都在 astro.config.mjs 中通过 esa({ isr: { routes } }) 配置。",
  "isrRoute.switchToCache": "对比：Astro.cache.set() →",
  "isrRoute.configHeading": "Adapter 声明式 ISR 配置",
  "isrRoute.configNote":
    "@alicloud-esa/astro 适配器缓存 /isr-route 的 HTML，并设置 CDN-Cache-Control、Cache-Control 和 Cache-Tag 响应头。可调用 cache.invalidate() 按需刷新，也可使用 ESA_REVALIDATE_TOKEN 向 /__esa_revalidate 发送 POST 请求。",

  // SSR (ssr.astro)
  "ssr.pageTitle": "SSR · 服务端渲染",
  "ssr.badge": "SSR",
  "ssr.title": "服务端渲染 (SSR)",
  "ssr.descBefore": "通过",
  "ssr.descAfter":
    " 在每次请求时动态渲染。刷新页面即可确认请求 ID 与 UTC 时间戳实时重新生成。",
  "ssr.renderedAt": "渲染时间 (UTC)",
  "ssr.requestId": "请求 ID",
  "ssr.serverRuntime": "服务端运行时",
  "ssr.queryHeading": "查询参数回显",
  "ssr.reset": "重置",
  "ssr.queryEmpty":
    "未提供查询参数。点击上方预设链接，或在 URL 末尾附加 ?key=value 进行测试。",
  "ssr.headersHeading": "入站请求头",
  "ssr.headerMissing": "（未携带）",

  // Streaming (streaming.astro + StreamedChunk.astro + DeferredIsland.astro)
  "streaming.pageTitle": "流式渲染 · HTML 流与服务端群岛",
  "streaming.badge": "流式渲染 + 服务端群岛",
  "streaming.directive": "Astro HTML 流式输出 · server:defer",
  "streaming.title": "渐进式 HTML 流式渲染与服务端群岛",
  "streaming.descPart1": "文档头部已于",
  "streaming.descPart2":
    " 先行输出。阶段 01 与 02 随异步任务完成按文档顺序内联流式输出；阶段 03 作为 Astro 服务端群岛（",
  "streaming.descPart3": "）带外异步渲染，并即时展示占位骨架。",
  "streaming.stage1.number": "01 · 流式分片",
  "streaming.stage1.title": "异步组件 #1",
  "streaming.stage2.number": "02 · 流式分片",
  "streaming.stage2.title": "异步组件 #2",
  "streaming.rowMechanism": "传输机制",
  "streaming.rowMechanismValue": "内联 HTML 流",
  "streaming.rowDelay": "模拟延迟",
  "streaming.rowRuntime": "服务端运行时",
  "streaming.stage3.number": "03 · 服务端群岛",
  "streaming.stage3.fallbackLoading": "正在加载延迟群岛（约 1600 ms）...",
  "streaming.stage3.title": "延迟渲染组件 (server:defer)",
  "streaming.islandRenderId": "群岛渲染 ID",
  "streaming.islandDelay": "模拟延迟",
  "streaming.islandDelayValue": "{delayMs} ms（带外异步获取）",
  "streaming.islandVisits": "读取会话访问次数",
  "streaming.islandVisitsValue": "/session 已记录 {visits} 次",

  // Image (image.astro)
  "image.pageTitle": "图片优化",
  "image.badge": "图片优化 · astro:assets",
  "image.endpointNote": "端点：/_image（按需处理）",
  "image.title": "图片优化",
  "image.descPart1": "演示 Astro",
  "image.descPart2": "通过",
  "image.descPart3":
    "进行的按需转换（WebP 转码与缩放），覆盖远程 HTTPS 图片、来自",
  "image.descPart4": " 的静态 ES 导入，以及来自",
  "image.descPart5": " 的直接相对路径。",
  "image.card1.title": "01 · 远程图片",
  "image.card1.desc1": "已在",
  "image.card1.desc2":
    " 中授权的外部 HTTPS PNG（1004 × 986），经由",
  "image.card1.desc3": " 缩放为 640 × 629 并以 75 质量转为 WebP。",
  "image.card2.title": "02 · 静态导入",
  "image.card2.desc1": "导入自",
  "image.card2.desc2": "（1280 × 800），在",
  "image.card2.desc3": "下生成内容指纹并于请求时转换为 640 × 400 WebP。",
  "image.card3.title": "03 · 相对路径",
  "image.card3.desc1": "通过",
  "image.card3.desc2": "（1280 × 800）引用。在 Astro 中，",
  "image.card3.desc3": "下的相对路径会绕过",
  "image.card3.desc4": "并直接返回静态文件。",
  "image.telemetryOriginal": "原图尺寸",
  "image.telemetryDecoded": "解码尺寸",
  "image.telemetryRendered": "渲染尺寸 (CSS)",
  "image.telemetrySize": "格式 / 体积",
  "image.telemetryUrl": "解析地址",
  "image.resize.eyebrow": "同图缩放效果对比",
  "image.resize.heading": "缩放对比（64px → 256px → 640px）",
  "image.resize.desc":
    "使用同一张 1280 × 800 原图，固定 quality=75 与 WebP 格式输出三个宽度，按返回图片的真实像素尺寸直接渲染，不做 CSS 缩放。",
  "image.resize.tier1": "小图 · 64 × 40",
  "image.resize.tier2": "中图 · 256 × 160",
  "image.resize.tier3": "大图 · 640 × 400",
  "image.quality.eyebrow": "同图质量压缩对比",
  "image.quality.heading": "质量对比（q=5 vs q=50 vs q=95）",
  "image.quality.desc":
    "同一张图固定输出 256 × 160 WebP，并排对比三档质量参数，按真实像素尺寸直接渲染。",
  "image.quality.zoomOff": "1× 正常视图",
  "image.quality.zoomOn": "2.5× 细节放大",
  "image.quality.tierLow": "低质量 · quality=5",
  "image.quality.tierMid": "均衡 · quality=50",
  "image.quality.tierHigh": "高质量 · quality=95",
  "image.matrixHeading": "优化策略矩阵",
  "image.colSourceType": "图片来源",
  "image.colInput": "输入路径",
  "image.colEndpoint": "处理端点",
  "image.colNotes": "说明",
  "image.row1.source": "远程 URL",
  "image.row1.notes": "经 image.remotePatterns 授权，按需转码为 WebP",
  "image.row2.source": "静态导入",
  "image.row2.notes": "生成 /_astro 哈希资源，按需缩放并转码为 WebP",
  "image.row3.source": "相对路径",
  "image.row3.endpoint": "静态直出",
  "image.row3.notes": "Astro 原样返回 public/ 资源，不经过 /_image",

  // API Demo (api-demo.astro)
  "api.pageTitle": "API · 服务端接口",
  "api.badge": "API 接口",
  "api.title": "Astro 服务端 API 接口",
  "api.descPart1": "向按需执行的 Astro 服务端接口（",
  "api.descPart2":
    "）发送实时 HTTP 请求，查看往返延迟、响应头以及服务端计算的 SHA-256 摘要。",
  "api.getTag": "查询参数检验",
  "api.getDesc":
    "返回服务端实时 UTC 时间、Unix 毫秒时间戳、Node 版本及每次请求唯一的请求 ID。",
  "api.getLabel": "label 查询参数",
  "api.getButton": "发送 GET 请求",
  "api.postTag": "JSON + SHA-256 摘要",
  "api.postDesc":
    "在服务端解析 JSON 请求体，通过 Web Crypto 计算 SHA-256 摘要并回显负载内容。",
  "api.postLabel": "JSON 请求体",
  "api.postButton": "发送 POST 请求",
  "api.inspectorHeading": "响应检查器",
  "api.inspectorEmpty":
    "点击上方按钮发送 GET 或 POST 请求，查看实时服务端响应。",
  "api.historyHeading": "最近调用记录",
  "api.networkError": "网络错误",

  // Session (session.astro)
  "session.pageTitle": "会话状态 · Astro 内置会话",
  "session.badge": "Astro.session",
  "session.title": "Astro 内置服务端会话",
  "session.descPart1": "演示 Astro 原生",
  "session.descPart2":
    "存储 API。浏览器仅保存不透明的会话 ID Cookie，状态数据保留在服务端。刷新本页即可观察访问计数器递增。",
  "session.httpsNotice":
    "部署后请使用 HTTPS 访问。通过 HTTP 提交表单可能会被拒绝，浏览器也无法保存带 Secure 标记的会话 Cookie。",
  "session.feedbackReset":
    "原有会话已销毁，已为当前浏览器初始化全新会话。",
  "session.feedbackProfile": "已更新会话资料：{displayName}（{role}）。",
  "session.feedbackNote": "已将备忘录写入服务端会话。",
  "session.feedbackEmptyNote": "请先输入备忘内容再提交。",
  "session.visitsLabel": "会话访问次数",
  "session.profileLabel": "会话资料",
  "session.rolePrefix": "角色：",
  "session.lastMutation": "最近修改时间 (UTC)",
  "session.notModified": "尚未修改",
  "session.updateProfileHeading": "更新会话资料",
  "session.displayName": "显示名称",
  "session.role": "角色",
  "session.role.viewer": "viewer（查看者）",
  "session.role.editor": "editor（编辑者）",
  "session.role.reviewer": "reviewer（审核者）",
  "session.role.admin": "admin（管理员）",
  "session.saveProfile": "保存资料到会话",
  "session.appendNoteHeading": "添加会话备忘",
  "session.noteText": "备忘内容",
  "session.notePlaceholder": "例如：已验证页面刷新后服务端会话状态持久化",
  "session.addNote": "添加备忘",
  "session.storedNotes": "已存储备忘（{count}/8）",
  "session.destroySession": "销毁会话",
  "session.notesEmpty": "当前会话尚无备忘记录。",
  "session.payloadHeading": "服务端会话数据快照",
};

export const messages: Record<Locale, Record<MessageKey, string>> = {
  en,
  zh,
};

export interface EsaI18nApi {
  getLocale: () => Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  onChange: (fn: (locale: Locale) => void) => () => void;
}

declare global {
  interface Window {
    __esaI18n?: EsaI18nApi;
  }
}
