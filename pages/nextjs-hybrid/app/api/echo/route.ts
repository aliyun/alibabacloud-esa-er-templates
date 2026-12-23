import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID().slice(0, 8);
  const rawBody = await request.text();

  if (rawBody.length > 16_384) {
    return NextResponse.json(
      { error: "Payload exceeds 16 KB limit." },
      { status: 413 }
    );
  }

  let parsed: unknown;
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const normalized = JSON.stringify(parsed);
  const digest = await sha256Hex(normalized);

  return NextResponse.json(
    {
      framework: "Next.js 16",
      endpoint: "/api/echo",
      requestId,
      serverTime: new Date().toISOString(),
      byteLength: new TextEncoder().encode(normalized).byteLength,
      sha256: digest,
      received: parsed,
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Demo-Request-Id": requestId,
      },
    }
  );
}
