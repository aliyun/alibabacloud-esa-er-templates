import { randomUUID } from 'node:crypto';

export function loader() {
  return Response.json(
    {
      timestamp: new Date().toISOString(),
      epochMs: Date.now(),
      requestId: randomUUID(),
      framework: 'remix',
      runtime: `Node ${process.version}`,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
