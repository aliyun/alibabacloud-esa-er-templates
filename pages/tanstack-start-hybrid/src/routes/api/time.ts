import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/time')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        return Response.json(
          {
            timestamp: new Date().toISOString(),
            unixMs: Date.now(),
            requestId: crypto.randomUUID().slice(0, 8),
            label: url.searchParams.get('label') || 'default',
            runtime: `Node ${process.version}`,
            framework: 'tanstack-start',
          },
          {
            headers: {
              'Cache-Control': 'private, no-store, max-age=0',
            },
          }
        );
      },
    },
  },
});
