export async function data() {
  return {
    renderedAt: new Date().toISOString(),
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
