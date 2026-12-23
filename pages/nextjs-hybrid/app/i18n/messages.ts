export type Locale = "en" | "zh";

export const en = {
  // Header & Navigation
  "header.brandTitle": "Next.js Hybrid",
  "header.navAriaLabel": "Primary",
  "header.langSwitchAriaLabel": "Language selector",
  "nav.overview": "Overview",
  "nav.ssg": "SSG",
  "nav.isr": "ISR",
  "nav.ssr": "SSR",
  "nav.streaming": "Streaming",
  "nav.image": "Image",
  "nav.api": "API",
  "nav.actions": "Actions",

  // Footer
  "footer.title": "ESA Next.js Hybrid Rendering Template · Alibaba Cloud ESA Pages",
  "footer.stack": "App Router · React 19 · Next.js 16",

  // Overview Page (/)
  "home.kicker.platform": "ESA Pages",
  "home.kicker.reference": "Hybrid rendering",
  "hero.routes": "Explore routes",
  "hero.ssr": "Try SSR",
  "home.title": "Next.js",
  "home.description":
    "Compare static pages, streaming responses and Server Actions in the App Router.",
  "home.meta.indexMode": "Index Mode: Static (SSG)",
  "home.meta.builtUtc": "Built UTC: {builtAt}",
  "home.meta.framework": "Framework: Next.js 16.4 / React 19",
  "home.matrix.heading": "Route Matrix",
  "home.matrix.count": "{count} routes configured",
  "home.matrix.col.route": "Route",
  "home.matrix.col.mode": "Mode",
  "home.matrix.col.config": "Configuration",
  "home.matrix.col.behavior": "Behavior",
  "home.matrix.col.inspect": "Inspect",
  "home.matrix.open": "Open →",
  "home.route.ssg.mode": "SSG",
  "home.route.ssg.summary":
    "Pre-rendered once at build time. HTML timestamp remains fixed across reloads.",
  "home.route.isr.mode": "ISR",
  "home.route.isr.summary":
    "Served from cache and automatically regenerated on the first request after 10 seconds.",
  "home.route.ssr.mode": "SSR",
  "home.route.ssr.summary":
    "Rendered on the server for every request with live headers, query params, and request ID.",
  "home.route.streaming.mode": "Streaming",
  "home.route.streaming.summary":
    "Flushes the document shell immediately while async Server Components stream in progressively.",
  "home.route.image.mode": "Image",
  "home.route.image.summary":
    "Tests runtime image resizing and format negotiation for remote URLs, static imports, and public paths.",
  "home.route.api.mode": "API Routes",
  "home.route.api.summary":
    "Interactive client bench for GET /api/time and POST /api/echo with latency and SHA-256 verification.",
  "home.route.actions.mode": "Server Actions",
  "home.route.actions.summary":
    "Next.js App Router form mutations with React 19 useActionState and server-side cookie persistence.",

  // Quick API Probe
  "probe.title": "Live Runtime Probe",
  "probe.descPrefix": "Verify client-to-server Route Handler execution against ",
  "probe.descSuffix": ".",
  "probe.button.idle": "Ping /api/time",
  "probe.button.loading": "Requesting...",
  "probe.error": "Error: {error}",
  "probe.requestFailed": "Request failed",
  "probe.field.serverUtc": "Server UTC",
  "probe.field.requestId": "Request ID",
  "probe.field.runtime": "Runtime",
  "probe.field.roundTrip": "Round Trip",

  // Elapsed Clock
  "clock.heading": "Browser Clock vs. Server Snapshot",
  "clock.synchronizing": "Synchronizing...",
  "clock.ageLabel": "Age of rendered HTML",
  "clock.windowLabel": "Revalidation Window",
  "clock.expired": "Expired ({elapsed}s / {window}s) — reload to regenerate",
  "clock.fresh": "Fresh ({elapsed}s / {window}s)",

  // SSG Page
  "ssg.badge": "SSG",
  "ssg.title": "Static Site Generation",
  "ssg.descPrefix": "This route is compiled into static HTML during ",
  "ssg.descSuffix":
    ". Reload the page in production mode: the generated timestamp below stays frozen while the browser clock continues advancing.",
  "ssg.card.generatedAt": "Generated At (UTC)",
  "ssg.card.snapshotToken": "Snapshot Token",
  "ssg.card.buildRuntime": "Build Runtime",
  "ssg.meta.heading": "Build Artifact Metadata",
  "ssg.fact.config.field": "Route Segment Config",
  "ssg.fact.config.note": "Forces static HTML generation during next build.",
  "ssg.fact.runtime.field": "Build Node Runtime",
  "ssg.fact.runtime.note":
    "Captured once when the static HTML artifact was produced.",
  "ssg.fact.policy.field": "Revalidation Policy",
  "ssg.fact.policy.value": "None (immutable until next build)",
  "ssg.fact.policy.note":
    "Reloading in production always serves the same timestamp and token.",

  // ISR Page
  "isr.badge": "ISR · 10s TTL",
  "isr.title": "Incremental Static Regeneration",
  "isr.description":
    "This route uses time-based background revalidation with a 10-second window. Requests within 10 seconds receive the cached HTML snapshot. Once the window expires, the next incoming request triggers regeneration automatically.",
  "isr.card.cachedSnapshot": "Cached Snapshot (UTC)",
  "isr.card.generationId": "Generation ID",
  "isr.card.revalidateInterval": "Revalidate Interval",
  "isr.card.intervalValue": "10 seconds",
  "isr.verify.heading": "How to Verify Time-Based ISR",
  "isr.verify.step1Prefix": "Note the ",
  "isr.verify.step1Strong1": "Generation ID",
  "isr.verify.step1Mid": " and ",
  "isr.verify.step1Strong2": "Cached Snapshot",
  "isr.verify.step1Suffix": " timestamp above.",
  "isr.verify.step2":
    "Reload within 10 seconds on a production build (or deployed ESA Pages URL): both values remain unchanged.",
  "isr.verify.step3":
    "Wait until the progress bar passes 10 seconds, then reload once to trigger background regeneration and reload again to observe the refreshed snapshot.",
  "isr.verify.notePrefix":
    "Revalidation follows time-based TTL policy only. In local ",
  "isr.verify.noteMid": ", Next.js renders every request fresh by design; run ",
  "isr.verify.noteSuffix": " to test full cache behavior locally.",
  "isr.inspector.heading": "Live Cache Response Headers",
  "isr.inspector.subtitle":
    "Fetches GET /isr (same-origin, bypassing browser cache) and prints cache-related HTTP response headers here and to the browser console.",
  "isr.inspector.probeButton": "Fetch /isr Headers",
  "isr.inspector.probing": "Probing...",
  "isr.inspector.clear": "Clear",
  "isr.inspector.notPresent": "(not present)",
  "isr.inspector.snapshotId": "Snapshot",
  "isr.inspector.historyHeading": "Recent Probe Log ({count})",
  "isr.inspector.error": "Failed to inspect response headers",

  // SSR Page
  "ssr.badge": "SSR",
  "ssr.title": "Server-Side Rendering",
  "ssr.descPrefix":
    "Executed on the server for every single HTTP request using Next.js 16 async ",
  "ssr.descMid": " and ",
  "ssr.descSuffix":
    ". Reload this page to confirm the Request ID and UTC timestamp update on every hit.",
  "ssr.card.renderedAt": "Rendered At (UTC)",
  "ssr.card.requestId": "Request ID",
  "ssr.card.serverRuntime": "Server Runtime",
  "ssr.query.heading": "Query Parameter Reflection",
  "ssr.query.reset": "Reset",
  "ssr.query.empty":
    "No query parameters supplied. Click a preset above or append ?key=value to the URL.",
  "ssr.headers.heading": "Incoming Request Headers",
  "ssr.headers.notPresent": "(not present)",

  // Streaming Page
  "streaming.badge": "Streaming SSR",
  "streaming.directive": "React <Suspense> + HTTP chunked transfer",
  "streaming.title": "Progressive HTML Streaming",
  "streaming.descPrefix": "The outer shell below flushes immediately at ",
  "streaming.descSuffix":
    ". Three independent async Server Components resolve at staggered intervals (300 ms, 900 ms, 1600 ms) and stream into place without blocking Time to First Byte.",
  "streaming.stageTitle": "Async Server Component #{index}",
  "streaming.stageLoading": "Streaming (~{ms} ms)...",
  "streaming.row.boundary": "Boundary",
  "streaming.row.delay": "Simulated Delay",
  "streaming.row.runtime": "Server Runtime",

  // Image Optimization Page
  "image.badge": "IMAGE · next/image",
  "image.endpointLabel": "Endpoint: /_next/image",
  "image.title": "Image Optimization",
  "image.desc1": "Demonstrates Next.js ",
  "image.desc2": " automatic resizing, responsive ",
  "image.desc3":
    " generation, and WebP/AVIF content negotiation across remote URLs, static ES imports, and ",
  "image.desc4": " relative paths.",
  "image.card1.title": "01 · Remote Image",
  "image.card1.desc1": "External HTTPS PNG (1004 × 986) authorized via ",
  "image.card1.desc2": " and resized on demand through ",
  "image.card1.desc3": ".",
  "image.card2.title": "02 · Static Import",
  "image.card2.desc1": "Imported from ",
  "image.card2.desc2":
    " (1280 × 800). Dimensions, content hash, and blurDataURL are computed at build time.",
  "image.card3.title": "03 · Relative Path",
  "image.card3.desc1": "Referenced via site-relative path ",
  "image.card3.desc2":
    " (1280 × 800) with explicit dimensions and runtime optimization.",
  "image.matrix.heading": "Optimization Matrix",
  "image.matrix.col.source": "Source Type",
  "image.matrix.col.input": "Input",
  "image.matrix.col.endpoint": "Endpoint",
  "image.matrix.col.notes": "Notes",
  "image.matrix.row1.source": "Remote URL",
  "image.matrix.row1.notes": "Validated against images.remotePatterns",
  "image.matrix.row2.source": "Static Import",
  "image.matrix.row2.notes":
    "Hashed /_next/static/media asset + blur placeholder",
  "image.matrix.row3.source": "Relative Path",
  "image.matrix.row3.notes": "Served from public/ and transcoded on demand",
  "image.telemetry.waiting": "Waiting for image load...",
  "image.telemetry.loading": "Loading...",
  "image.telemetry.original": "Original",
  "image.telemetry.decoded": "Decoded",
  "image.telemetry.rendered": "Rendered (CSS)",
  "image.telemetry.size": "Format / Size",
  "image.telemetry.resolvedUrl": "Resolved URL",
  "image.resize.eyebrow": "SAME-IMAGE RESIZE COMPARISON",
  "image.resize.heading": "Resize Effect (64px → 256px → 640px)",
  "image.resize.desc":
    "Compare three display widths at quality 75. The browser selects a source from srcSet based on screen density.",
  "image.resize.tier1": "Small · 64 × 40",
  "image.resize.tier2": "Medium · 256 × 160",
  "image.resize.tier3": "Large · 640 × 400",
  "image.quality.eyebrow": "SAME-IMAGE QUALITY COMPARISON",
  "image.quality.heading": "Quality Effect (q=5 vs q=50 vs q=95)",
  "image.quality.desc":
    "Compare three quality settings from images.qualities in next.config.ts at the same display size of 256 × 160.",
  "image.quality.zoomOff": "1× Normal",
  "image.quality.zoomOn": "2.5× Detail Zoom",
  "image.quality.tierLow": "Low · quality=5",
  "image.quality.tierMid": "Balanced · quality=50",
  "image.quality.tierHigh": "High · quality=95",

  // API Demo Page & Workbench
  "api.badge": "API Route Handlers",
  "api.title": "Server API Route Handlers",
  "api.description":
    "Test live JSON endpoints backed by Next.js App Router Route Handlers. Measure round-trip latency, inspect response headers, and verify server-side SHA-256 digest computation.",
  "api.get.tag": "Query Inspection",
  "api.get.description":
    "Returns live server UTC time, unix milliseconds, Node runtime version, and a per-request identifier.",
  "api.get.label": "label query parameter",
  "api.get.button.idle": "Send GET Request",
  "api.get.button.busy": "Sending...",
  "api.post.tag": "JSON + SHA-256 Digest",
  "api.post.description":
    "Validates a JSON payload on the server, computes its Web Crypto SHA-256 hash, and echoes the normalized structure.",
  "api.post.label": "JSON request body",
  "api.post.button.idle": "Send POST Request",
  "api.post.button.busy": "Sending...",
  "api.inspector.heading": "Response Inspector",
  "api.inspector.empty":
    "Send a GET or POST request above to inspect the live server response.",
  "api.history.heading": "Recent Calls",
  "api.networkError": "Network error",

  // Server Actions Page & Workbench
  "actions.badge": "Server Actions",
  "actions.title": "Next.js Server Actions & HttpOnly Cookies",
  "actions.descPrefix":
    "Submit mutations directly to a server function without writing a manual fetch handler. Data is stored in an ",
  "actions.descMid": " cookie via Next.js 16 async ",
  "actions.descSuffix": " and read back during Server-Side Rendering on reload.",
  "actions.form.category": "Category",
  "actions.form.note": "Inspection Note",
  "actions.form.placeholder":
    "e.g. Verified streaming chunks and cookie persistence",
  "actions.form.submit.idle": "Save Note via Server Action",
  "actions.form.submit.pending": "Executing Server Action...",
  "actions.form.clear": "Clear All Notes",
  "actions.tag.general": "general",
  "actions.tag.verify": "verify",
  "actions.tag.issue": "issue",
  "actions.tag.release": "release",
  "actions.state.heading": "Persisted Cookie State ({count}/8)",
  "actions.state.empty":
    "No notes stored yet. Submit a note above, then reload the page to verify server-side cookie hydration.",
  "actions.msg.cleared": "Cleared cookie-backed notes on the server.",
  "actions.msg.empty": "Enter a note message before submitting.",
  "actions.msg.stored": "Stored note {id} via Server Action.",
} as const;

export type MessageKey = keyof typeof en;

export const zh: Record<MessageKey, string> = {
  // Header & Navigation
  "header.brandTitle": "Next.js 混合渲染",
  "header.navAriaLabel": "主导航",
  "header.langSwitchAriaLabel": "切换语言",
  "nav.overview": "概览",
  "nav.ssg": "SSG",
  "nav.isr": "ISR",
  "nav.ssr": "SSR",
  "nav.streaming": "流式渲染",
  "nav.image": "图片优化",
  "nav.api": "API",
  "nav.actions": "服务端操作",

  // Footer
  "footer.title": "ESA Next.js 混合渲染模板 · 阿里云 ESA Pages",
  "footer.stack": "App Router · React 19 · Next.js 16",

  // Overview Page (/)
  "home.kicker.platform": "ESA Pages",
  "home.kicker.reference": "混合渲染",
  "hero.routes": "浏览路由",
  "hero.ssr": "体验 SSR",
  "home.title": "Next.js",
  "home.description":
    "在 App Router 中对比静态页面、流式响应与 Server Actions。",
  "home.meta.indexMode": "首页模式：静态生成 (SSG)",
  "home.meta.builtUtc": "构建时间 (UTC)：{builtAt}",
  "home.meta.framework": "框架：Next.js 16.4 / React 19",
  "home.matrix.heading": "路由矩阵",
  "home.matrix.count": "已配置 {count} 个路由",
  "home.matrix.col.route": "路由",
  "home.matrix.col.mode": "模式",
  "home.matrix.col.config": "配置方式",
  "home.matrix.col.behavior": "行为说明",
  "home.matrix.col.inspect": "查看",
  "home.matrix.open": "打开 →",
  "home.route.ssg.mode": "SSG",
  "home.route.ssg.summary":
    "在构建时一次性预渲染，刷新页面后 HTML 时间戳始终保持不变。",
  "home.route.isr.mode": "ISR",
  "home.route.isr.summary":
    "优先从缓存返回，10 秒后由首次到达的请求自动触发后台重新生成。",
  "home.route.ssr.mode": "SSR",
  "home.route.ssr.summary":
    "每次请求均在服务端实时渲染，展示实时请求头、查询参数与请求 ID。",
  "home.route.streaming.mode": "流式渲染",
  "home.route.streaming.summary":
    "立即输出页面外层骨架，异步服务端组件按各自耗时分批流式填充。",
  "home.route.image.mode": "图片优化",
  "home.route.image.summary":
    "验证远程 URL、静态导入与 public 相对路径的运行时图片缩放与格式协商。",
  "home.route.api.mode": "API 路由",
  "home.route.api.summary":
    "面向 GET /api/time 与 POST /api/echo 的交互式测试台，支持耗时测量与 SHA-256 校验。",
  "home.route.actions.mode": "服务端操作",
  "home.route.actions.summary":
    "基于 Next.js App Router、React 19 useActionState 与服务端 Cookie 持久化的表单提交。",

  // Quick API Probe
  "probe.title": "实时运行时探测",
  "probe.descPrefix": "验证客户端到服务端路由处理器 ",
  "probe.descSuffix": " 的实时执行链路。",
  "probe.button.idle": "探测 /api/time",
  "probe.button.loading": "请求中...",
  "probe.error": "错误：{error}",
  "probe.requestFailed": "请求失败",
  "probe.field.serverUtc": "服务端时间 (UTC)",
  "probe.field.requestId": "请求 ID",
  "probe.field.runtime": "运行时",
  "probe.field.roundTrip": "往返耗时",

  // Elapsed Clock
  "clock.heading": "浏览器时钟 vs. 服务端快照",
  "clock.synchronizing": "同步中...",
  "clock.ageLabel": "已渲染 HTML 存续时长",
  "clock.windowLabel": "再验证窗口",
  "clock.expired": "已过期（{elapsed}s / {window}s）— 刷新以重新生成",
  "clock.fresh": "缓存有效（{elapsed}s / {window}s）",

  // SSG Page
  "ssg.badge": "SSG",
  "ssg.title": "静态站点生成 (SSG)",
  "ssg.descPrefix": "该路由在 ",
  "ssg.descSuffix":
    " 阶段即被编译为静态 HTML。在生产模式下刷新页面，下方生成时间戳会保持固定，而浏览器时钟持续走动。",
  "ssg.card.generatedAt": "生成时间 (UTC)",
  "ssg.card.snapshotToken": "快照标识",
  "ssg.card.buildRuntime": "构建运行时",
  "ssg.meta.heading": "构建产物元数据",
  "ssg.fact.config.field": "路由段配置",
  "ssg.fact.config.note": "强制在 next build 期间生成静态 HTML。",
  "ssg.fact.runtime.field": "构建 Node 运行时",
  "ssg.fact.runtime.note": "在生成静态 HTML 产物时一次性捕获。",
  "ssg.fact.policy.field": "再验证策略",
  "ssg.fact.policy.value": "无（下次构建前不可变）",
  "ssg.fact.policy.note":
    "在生产环境中反复刷新始终返回相同的时间戳与快照标识。",

  // ISR Page
  "isr.badge": "ISR · 10s TTL",
  "isr.title": "增量静态再生 (ISR)",
  "isr.description":
    "该路由采用 10 秒时间窗口的后台定时再验证策略。10 秒内的请求直接命中缓存的 HTML 快照；窗口过期后，下一次请求将自动触发后台重新生成。",
  "isr.card.cachedSnapshot": "缓存快照时间 (UTC)",
  "isr.card.generationId": "生成批次 ID",
  "isr.card.revalidateInterval": "再验证间隔",
  "isr.card.intervalValue": "10 秒",
  "isr.verify.heading": "如何验证基于时间的 ISR",
  "isr.verify.step1Prefix": "记录上方的 ",
  "isr.verify.step1Strong1": "生成批次 ID",
  "isr.verify.step1Mid": " 与 ",
  "isr.verify.step1Strong2": "缓存快照时间",
  "isr.verify.step1Suffix": "。",
  "isr.verify.step2":
    "在生产构建（或已部署的 ESA Pages 域名）上于 10 秒内刷新页面：两个值均保持不变。",
  "isr.verify.step3":
    "等待进度条超过 10 秒后刷新一次以触发后台重新生成，随后再次刷新即可看到更新后的快照。",
  "isr.verify.notePrefix": "再验证仅遵循基于时间的 TTL 策略。在本地运行 ",
  "isr.verify.noteMid": " 时，Next.js 默认每次请求实时渲染；请运行 ",
  "isr.verify.noteSuffix": " 以在本地验证完整缓存行为。",
  "isr.inspector.heading": "实时缓存响应头调试",
  "isr.inspector.subtitle":
    "发起同源 GET /isr 请求（绕过浏览器本地缓存），在下方及浏览器 Console 中打印每次请求的缓存相关响应头。",
  "isr.inspector.probeButton": "探测 /isr 响应头",
  "isr.inspector.probing": "探测中...",
  "isr.inspector.clear": "清空",
  "isr.inspector.notPresent": "（未返回）",
  "isr.inspector.snapshotId": "快照 ID",
  "isr.inspector.historyHeading": "最近请求记录（{count}）",
  "isr.inspector.error": "获取响应头失败",

  // SSR Page
  "ssr.badge": "SSR",
  "ssr.title": "服务端渲染 (SSR)",
  "ssr.descPrefix": "每次 HTTP 请求均在服务端实时执行，通过 Next.js 16 异步 ",
  "ssr.descMid": " 与 ",
  "ssr.descSuffix":
    " 获取请求上下文。刷新页面即可确认请求 ID 与 UTC 时间戳每次都会更新。",
  "ssr.card.renderedAt": "渲染时间 (UTC)",
  "ssr.card.requestId": "请求 ID",
  "ssr.card.serverRuntime": "服务端运行时",
  "ssr.query.heading": "查询参数回显",
  "ssr.query.reset": "重置",
  "ssr.query.empty":
    "当前未传入查询参数。点击上方预设链接，或在 URL 末尾追加 ?key=value。",
  "ssr.headers.heading": "入站请求头",
  "ssr.headers.notPresent": "（未携带）",

  // Streaming Page
  "streaming.badge": "流式 SSR",
  "streaming.directive": "React <Suspense> + HTTP 分块传输",
  "streaming.title": "渐进式 HTML 流式渲染",
  "streaming.descPrefix": "下方页面外层骨架已于 ",
  "streaming.descSuffix":
    " 立即输出。三个独立的异步服务端组件分别在 300 ms、900 ms、1600 ms 后解析并流式填充，不会阻塞首字节时间 (TTFB)。",
  "streaming.stageTitle": "异步服务端组件 #{index}",
  "streaming.stageLoading": "流式传输中（约 {ms} ms）...",
  "streaming.row.boundary": "Suspense 边界",
  "streaming.row.delay": "模拟延迟",
  "streaming.row.runtime": "服务端运行时",

  // Image Optimization Page
  "image.badge": "图片优化 · next/image",
  "image.endpointLabel": "优化端点：/_next/image",
  "image.title": "图片优化",
  "image.desc1": "演示 Next.js ",
  "image.desc2": " 自动缩放、响应式 ",
  "image.desc3":
    " 生成，以及面向远程 URL、静态 ES 导入与 ",
  "image.desc4": " 相对路径的 WebP/AVIF 格式协商。",
  "image.card1.title": "01 · 远程图片",
  "image.card1.desc1": "外部 HTTPS PNG 图片（1004 × 986），通过 ",
  "image.card1.desc2": " 授权，并经由 ",
  "image.card1.desc3": " 按需缩放优化。",
  "image.card2.title": "02 · 静态导入",
  "image.card2.desc1": "从 ",
  "image.card2.desc2":
    "（1280 × 800）静态导入。图片尺寸、内容哈希与 blurDataURL 均在构建阶段计算。",
  "image.card3.title": "03 · 相对路径",
  "image.card3.desc1": "通过站点相对路径 ",
  "image.card3.desc2": "（1280 × 800）引用，显式声明尺寸并在运行时优化。",
  "image.matrix.heading": "优化策略矩阵",
  "image.matrix.col.source": "图片来源",
  "image.matrix.col.input": "输入路径",
  "image.matrix.col.endpoint": "优化端点",
  "image.matrix.col.notes": "说明",
  "image.matrix.row1.source": "远程 URL",
  "image.matrix.row1.notes": "通过 images.remotePatterns 域名白名单校验",
  "image.matrix.row2.source": "静态导入",
  "image.matrix.row2.notes": "生成带哈希的 /_next/static/media 资源与模糊占位图",
  "image.matrix.row3.source": "相对路径",
  "image.matrix.row3.notes": "从 public/ 目录提供并按需转码优化",
  "image.telemetry.waiting": "等待图片加载...",
  "image.telemetry.loading": "加载中...",
  "image.telemetry.original": "原图尺寸",
  "image.telemetry.decoded": "解码尺寸",
  "image.telemetry.rendered": "渲染尺寸 (CSS)",
  "image.telemetry.size": "格式 / 体积",
  "image.telemetry.resolvedUrl": "实际请求地址",
  "image.resize.eyebrow": "同图缩放效果对比",
  "image.resize.heading": "缩放对比（64px → 256px → 640px）",
  "image.resize.desc":
    "固定 quality=75，对比三种显示宽度。浏览器会根据屏幕像素密度从 srcSet 选择图片。",
  "image.resize.tier1": "小图 · 64 × 40",
  "image.resize.tier2": "中图 · 256 × 160",
  "image.resize.tier3": "大图 · 640 × 400",
  "image.quality.eyebrow": "同图质量压缩对比",
  "image.quality.heading": "质量对比（q=5 vs q=50 vs q=95）",
  "image.quality.desc":
    "以 256 × 160 的显示尺寸，对比 next.config.ts 中 images.qualities 配置的三档压缩质量。",
  "image.quality.zoomOff": "1× 正常视图",
  "image.quality.zoomOn": "2.5× 细节放大",
  "image.quality.tierLow": "低质量 · quality=5",
  "image.quality.tierMid": "均衡 · quality=50",
  "image.quality.tierHigh": "高质量 · quality=95",

  // API Demo Page & Workbench
  "api.badge": "API 路由处理器",
  "api.title": "服务端 API 路由处理器",
  "api.description":
    "测试由 Next.js App Router 路由处理器驱动的实时 JSON 接口。测量往返耗时、查看响应头，并验证服务端 SHA-256 摘要计算。",
  "api.get.tag": "查询参数探测",
  "api.get.description":
    "返回服务端实时 UTC 时间、Unix 毫秒时间戳、Node 运行时版本以及单次请求标识。",
  "api.get.label": "label 查询参数",
  "api.get.button.idle": "发送 GET 请求",
  "api.get.button.busy": "发送中...",
  "api.post.tag": "JSON + SHA-256 摘要",
  "api.post.description":
    "在服务端校验 JSON 请求体，通过 Web Crypto 计算 SHA-256 哈希并回显标准化结果。",
  "api.post.label": "JSON 请求体",
  "api.post.button.idle": "发送 POST 请求",
  "api.post.button.busy": "发送中...",
  "api.inspector.heading": "响应检查器",
  "api.inspector.empty":
    "在上方发送 GET 或 POST 请求，以查看服务端实时响应。",
  "api.history.heading": "最近调用记录",
  "api.networkError": "网络错误",

  // Server Actions Page & Workbench
  "actions.badge": "服务端操作",
  "actions.title": "Next.js Server Actions 与 HttpOnly Cookie",
  "actions.descPrefix":
    "无需手写 fetch 接口即可直接向服务端函数提交数据变更。数据会保存在 ",
  "actions.descMid": " Cookie 中（由 Next.js 16 异步 ",
  "actions.descSuffix": " 写入），并在刷新页面时于服务端渲染阶段回读。",
  "actions.form.category": "分类",
  "actions.form.note": "验证记录",
  "actions.form.placeholder": "例如：已验证流式分块传输与 Cookie 持久化",
  "actions.form.submit.idle": "通过 Server Action 保存记录",
  "actions.form.submit.pending": "正在执行 Server Action...",
  "actions.form.clear": "清空全部记录",
  "actions.tag.general": "常规",
  "actions.tag.verify": "验证",
  "actions.tag.issue": "问题",
  "actions.tag.release": "发布",
  "actions.state.heading": "已持久化 Cookie 状态（{count}/8）",
  "actions.state.empty":
    "暂无已保存记录。请在上方提交一条记录，然后刷新页面验证服务端 Cookie 状态回填。",
  "actions.msg.cleared": "已在服务端清空基于 Cookie 的记录。",
  "actions.msg.empty": "请先输入记录内容再提交。",
  "actions.msg.stored": "已通过 Server Action 保存记录 {id}。",
};

export const messages: Record<Locale, Record<MessageKey, string>> = {
  en,
  zh,
};
