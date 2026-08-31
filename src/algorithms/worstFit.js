import {
  allocationRecord,
  getMetrics,
  makeInitialBlocks,
  splitBlock
} from "./helpers";

export function worstFit(processes, totalMemory) {
  let blocks = makeInitialBlocks(totalMemory);
  const allocations = [];
  const failedProcesses = [];
  const steps = [];

  processes.forEach((process) => {
    steps.push({
      processId: process.id,
      processSize: process.size,
      action: "process",
      message: `Processing ${process.id} (${process.size} KB). Worst Fit searches for the largest hole.`
    });

    let worstIndex = -1;
    let worstSize = -1;

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (block.type !== "free") continue;

      if (block.size >= process.size && block.size > worstSize) {
        worstIndex = i;
        worstSize = block.size;
      }

      steps.push({
        processId: process.id,
        processSize: process.size,
        checkedBlock: i,
        action: "check",
        result: block.size >= process.size ? "candidate" : "too-small",
        blocks: blocks.map((b) => ({ ...b })),
        message: block.size >= process.size
          ? `Block ${i + 1}: ${block.size} KB — candidate for the largest suitable hole.`
          : `Block ${i + 1}: ${block.size} KB — too small.`
      });
    }

    if (worstIndex !== -1) {
      const chosenSize = blocks[worstIndex].size;
      const newBlocks = splitBlock(blocks, worstIndex, process);
      const allocatedBlock = newBlocks[worstIndex];
      allocations.push(allocationRecord(process, allocatedBlock, worstIndex + 1));
      blocks = newBlocks;

      steps.push({
        processId: process.id,
        processSize: process.size,
        checkedBlock: worstIndex,
        action: "allocate",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} allocated to the largest suitable block (${chosenSize} KB).`
      });
    } else {
      failedProcesses.push(process.id);
      steps.push({
        processId: process.id,
        processSize: process.size,
        action: "failed",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} failed: no suitable free block exists.`
      });
    }
  });

  const metrics = getMetrics(blocks, totalMemory, allocations, processes);
  return { memoryBlocks: blocks, allocations, failedProcesses, ...metrics, steps };
}
