import { randomUUID } from 'node:crypto';

export async function data() {
  return {
    generatedAt: new Date().toISOString(),
    generationId: randomUUID().slice(0, 8),
    ttlSeconds: 10,
    swrSeconds: 60,
    tag: 'isr-demo',
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
