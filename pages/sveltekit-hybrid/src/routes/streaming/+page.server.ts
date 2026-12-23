import type { PageServerLoad } from './$types';

interface StreamStageResult {
  stageIndex: number;
  stageNumber: string;
  delayMs: number;
  completedAt: string;
  elapsedMs: number;
  runtime: string;
  boundary: string;
}

function makeStage(
  stageIndex: number,
  stageNumber: string,
  delayMs: number,
  shellStartMs: number
): Promise<StreamStageResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now = Date.now();
      resolve({
        stageIndex,
        stageNumber,
        delayMs,
        completedAt: new Date(now).toISOString(),
        elapsedMs: now - shellStartMs,
        runtime: `Node ${process.version}`,
        boundary: `Svelte {#await} #${stageIndex}`,
      });
    }, delayMs);
  });
}

export const load: PageServerLoad = async () => {
  const shellStartMs = Date.now();
  return {
    shellIso: new Date(shellStartMs).toISOString(),
    stage1: makeStage(1, '01', 300, shellStartMs),
    stage2: makeStage(2, '02', 900, shellStartMs),
    stage3: makeStage(3, '03', 1600, shellStartMs),
  };
};
