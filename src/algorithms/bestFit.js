import {
  allocationRecord,
  getMetrics,
  makeInitialBlocks,
  splitBlock
} from "./helpers";

export function bestFit(processes, totalMemory) {
  let blocks = makeInitialBlocks(totalMemory);
  const allocations = [];
  const failedProcesses = [];
  const steps = [];

  processes.forEach((process) => {
    steps.push({
      processId: process.id,
      processSize: process.size,
      action: "process",
      message: `Processing ${process.id} (${process.size} KB). Best Fit checks every free block.`
    });

    let bestIndex = -1;
    let bestSize = Infinity;

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (block.type !== "free") continue;

      if (block.size >= process.size && block.size < bestSize) {
        bestIndex = i;
        bestSize = block.size;
      }

      steps.push({
        processId: process.id,
        processSize: process.size,
        checkedBlock: i,
        action: "check",
        result: block.size >= process.size ? "candidate" : "too-small",
        blocks: blocks.map((b) => ({ ...b })),
        message: block.size >= process.size
          ? `Block ${i + 1}: ${block.size} KB — candidate.`
          : `Block ${i + 1}: ${block.size} KB — too small.`
      });
    }

    if (bestIndex !== -1) {
      const chosenSize = blocks[bestIndex].size;
      const newBlocks = splitBlock(blocks, bestIndex, process);
      const allocatedBlock = newBlocks[bestIndex];
      allocations.push(allocationRecord(process, allocatedBlock, bestIndex + 1));
      blocks = newBlocks;

      steps.push({
        processId: process.id,
        processSize: process.size,
        checkedBlock: bestIndex,
        action: "allocate",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} allocated to the smallest suitable block (${chosenSize} KB).`
      });
    } else {
      failedProcesses.push(process.id);
      steps.push({
        processId: process.id,
        processSize: process.size,
        action: "failed",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} failed: Best Fit found no suitable free block.`
      });
    }
  });

  const metrics = getMetrics(blocks, totalMemory, allocations, processes);
  return { memoryBlocks: blocks, allocations, failedProcesses, ...metrics, steps };
}
