export const prerender = true;

export function load() {
  return {
    builtAt: new Date().toISOString(),
  };
}
