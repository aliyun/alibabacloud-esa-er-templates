export async function data() {
  const shellStartMs = Date.now();
  return {
    shellStartMs,
    shellIso: new Date(shellStartMs).toISOString(),
    nodeVersion: process.version,
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
