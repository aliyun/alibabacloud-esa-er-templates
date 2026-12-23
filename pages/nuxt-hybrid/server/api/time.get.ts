export default defineEventHandler((event) => {
  const query = getQuery(event);
  const label = typeof query.label === "string" && query.label ? query.label : "default";
  const requestId = crypto.randomUUID().slice(0, 8);
  const now = new Date();

  setResponseHeader(event, "Cache-Control", "no-store");
  setResponseHeader(event, "X-Demo-Request-Id", requestId);

  return {
    framework: "Nuxt 4",
    endpoint: "/api/time",
    label,
    requestId,
    timestamp: now.toISOString(),
    unixMs: now.getTime(),
    runtime: `Node ${process.version}`,
  };
});
