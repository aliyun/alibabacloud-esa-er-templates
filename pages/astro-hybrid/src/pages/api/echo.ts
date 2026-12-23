import type { APIRoute } from "astro";

export const prerender = false;

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const POST: APIRoute = async ({ request }) => {
  const requestId = crypto.randomUUID().slice(0, 8);
  const rawBody = await request.text();

  if (rawBody.length > 16_384) {
    return new Response(
      JSON.stringify({ error: "Payload exceeds 16 KB limit." }),
      {
        status: 413,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }
    );
  }

  let parsed: unknown;
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid JSON request body." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }
    );
  }

  const normalized = JSON.stringify(parsed);
  const digest = await sha256Hex(normalized);

  return new Response(
    JSON.stringify({
      framework: "Astro 7",
      endpoint: "/api/echo",
      requestId,
      serverTime: new Date().toISOString(),
      byteLength: new TextEncoder().encode(normalized).byteLength,
      sha256: digest,
      received: parsed,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Demo-Request-Id": requestId,
      },
    }
  );
};
