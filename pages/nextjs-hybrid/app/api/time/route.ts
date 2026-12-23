import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const label = request.nextUrl.searchParams.get("label") ?? "default";
  const requestId = crypto.randomUUID().slice(0, 8);
  const now = new Date();

  return NextResponse.json(
    {
      framework: "Next.js 16",
      endpoint: "/api/time",
      label,
      requestId,
      timestamp: now.toISOString(),
      unixMs: now.getTime(),
      runtime: `Node ${process.version}`,
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Demo-Request-Id": requestId,
      },
    }
  );
}
