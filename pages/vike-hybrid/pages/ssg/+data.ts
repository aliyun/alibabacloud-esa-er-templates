import { randomUUID } from 'node:crypto';

export async function data() {
  return {
    builtAt: new Date().toISOString(),
    buildId: randomUUID().slice(0, 8),
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
