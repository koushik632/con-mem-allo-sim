import {
  allocationRecord,
  getMetrics,
  makeInitialBlocks,
  splitBlock
} from "./helpers";

export function firstFit(processes, totalMemory) {
  let blocks = makeInitialBlocks(totalMemory);
  const allocations = [];
  const failedProcesses = [];
  const steps = [];
  let visualBlockCounter = 1;

  processes.forEach((process) => {
    steps.push({
      processId: process.id,
      processSize: process.size,
      action: "process",
      message: `Processing ${process.id} (${process.size} KB). First Fit starts from the beginning.`
    });

    let allocated = false;

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];

      if (block.type !== "free") continue;

      if (block.size >= process.size) {
        steps.push({
          processId: process.id,
          processSize: process.size,
          checkedBlock: i,
          action: "check",
          result: "suitable",
          blocks: blocks.map((b) => ({ ...b })),
          message: `Block ${i + 1}: ${block.size} KB — suitable for ${process.id}.`
        });

        const newBlocks = splitBlock(blocks, i, process);
        const allocatedBlock = newBlocks[i];
        allocations.push(allocationRecord(process, allocatedBlock, i + 1));
        blocks = newBlocks;

        steps.push({
          processId: process.id,
          processSize: process.size,
          checkedBlock: i,
          action: "allocate",
          blocks: blocks.map((b) => ({ ...b })),
          message: `${process.id} allocated to Block ${i + 1}.`
        });

        allocated = true;
        break;
      }

      steps.push({
        processId: process.id,
        processSize: process.size,
        checkedBlock: i,
        action: "check",
        result: "too-small",
        blocks: blocks.map((b) => ({ ...b })),
        message: `Block ${i + 1}: ${block.size} KB — too small for ${process.id} (${process.size} KB).`
      });
    }

    if (!allocated) {
      failedProcesses.push(process.id);
      steps.push({
        processId: process.id,
        processSize: process.size,
        action: "failed",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} could not be allocated: no free block is large enough.`
      });
    }
  });

  const metrics = getMetrics(blocks, totalMemory, allocations, processes);
  return { memoryBlocks: blocks, allocations, failedProcesses, ...metrics, steps };
}
