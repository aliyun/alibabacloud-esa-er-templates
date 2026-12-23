export default defineEventHandler((event) => {
  const requestId = crypto.randomUUID().slice(0, 8);
  const startedAt = Date.now();
  const encoder = new TextEncoder();

  const stages = [
    {
      stageNumber: "01",
      title: "Streamed Chunk #1",
      delayMs: 300,
      rows: [
        { label: "Transport", value: "Chunked ReadableStream (NDJSON)" },
        { label: "Simulated Delay", value: "300 ms" },
        { label: "Server Runtime", value: `Node ${process.version}` },
      ],
    },
    {
      stageNumber: "02",
      title: "Streamed Chunk #2",
      delayMs: 600,
      rows: [
        { label: "Engine", value: "Nitro sendStream()" },
        { label: "Cumulative Target", value: "900 ms" },
        { label: "Progress", value: "2 / 3 chunks" },
      ],
    },
    {
      stageNumber: "03",
      title: "Streamed Chunk #3",
      delayMs: 700,
      rows: [
        { label: "Buffering Header", value: "X-Accel-Buffering: no" },
        { label: "Cumulative Target", value: "1600 ms" },
        { label: "Progress", value: "3 / 3 chunks" },
      ],
    },
  ];

  setResponseHeader(event, "Content-Type", "application/x-ndjson; charset=utf-8");
  setResponseHeader(event, "Cache-Control", "no-cache, no-store, must-revalidate");
  setResponseHeader(event, "X-Accel-Buffering", "no");
  setResponseHeader(event, "X-Demo-Request-Id", requestId);

  const stream = new ReadableStream({
    async start(controller) {
      for (const stage of stages) {
        await new Promise((resolve) => setTimeout(resolve, stage.delayMs));
        const completedAt = Date.now();
        const chunk = {
          requestId,
          stageNumber: stage.stageNumber,
          title: stage.title,
          completedAt: new Date(completedAt).toISOString(),
          elapsedMs: completedAt - startedAt,
          rows: stage.rows,
        };
        controller.enqueue(encoder.encode(`${JSON.stringify(chunk)}\n`));
      }
      controller.close();
    },
  });

  return sendStream(event, stream);
});
