async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default defineEventHandler(async (event) => {
  const requestId = crypto.randomUUID().slice(0, 8);
  const rawBody = (await readRawBody(event, "utf8")) ?? "";

  if (rawBody.length > 16_384) {
    throw createError({
      statusCode: 413,
      statusMessage: "Payload exceeds 16 KB limit.",
    });
  }

  let parsed: unknown;
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid JSON request body.",
    });
  }

  const normalized = JSON.stringify(parsed);
  const digest = await sha256Hex(normalized);

  setResponseHeader(event, "Cache-Control", "no-store");
  setResponseHeader(event, "X-Demo-Request-Id", requestId);

  return {
    framework: "Nuxt 4",
    endpoint: "/api/echo",
    requestId,
    serverTime: new Date().toISOString(),
    byteLength: new TextEncoder().encode(normalized).byteLength,
    sha256: digest,
    received: parsed,
  };
});
