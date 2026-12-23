import { randomUUID } from 'node:crypto';

export const prerender = true;

export function load() {
  return {
    builtAt: new Date().toISOString(),
    buildId: randomUUID().slice(0, 8),
  };
}
