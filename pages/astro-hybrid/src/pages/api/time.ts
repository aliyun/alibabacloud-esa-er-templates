import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const label = url.searchParams.get("label") ?? "default";
  const requestId = crypto.randomUUID().slice(0, 8);
  const now = new Date();

  return new Response(
    JSON.stringify({
      framework: "Astro 7",
      endpoint: "/api/time",
      label,
      requestId,
      timestamp: now.toISOString(),
      unixMs: now.getTime(),
      runtime: `Node ${process.version}`,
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
