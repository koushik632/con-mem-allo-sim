import {
  allocationRecord,
  getMetrics,
  makeInitialBlocks,
  splitBlock
} from "./helpers";

export function nextFit(processes, totalMemory) {
  let blocks = makeInitialBlocks(totalMemory);
  const allocations = [];
  const failedProcesses = [];
  const steps = [];
  let pointer = 0;

  processes.forEach((process) => {
    steps.push({
      processId: process.id,
      processSize: process.size,
      action: "process",
      message: `Processing ${process.id} (${process.size} KB). Next Fit starts at the current pointer.`
    });

    let allocated = false;
    let checked = 0;
    const startingPointer = pointer;

    while (checked < blocks.length) {
      const i = (startingPointer + checked) % blocks.length;
      const block = blocks[i];

      if (block.type === "free") {
        if (block.size >= process.size) {
          steps.push({
            processId: process.id,
            processSize: process.size,
            checkedBlock: i,
            action: "check",
            result: "suitable",
            blocks: blocks.map((b) => ({ ...b })),
            message: `Block ${i + 1}: ${block.size} KB — suitable.`
          });

          const newBlocks = splitBlock(blocks, i, process);
          const allocatedBlock = newBlocks[i];
          allocations.push(allocationRecord(process, allocatedBlock, i + 1));
          blocks = newBlocks;

          // Continue from the block immediately after the allocation.
          pointer = Math.min(i + 1, blocks.length - 1);

          steps.push({
            processId: process.id,
            processSize: process.size,
            checkedBlock: i,
            action: "allocate",
            blocks: blocks.map((b) => ({ ...b })),
            message: `${process.id} allocated to Block ${i + 1}. Next Fit pointer moves forward.`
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
          message: `Block ${i + 1}: ${block.size} KB — too small.`
        });
      }

      checked++;
    }

    if (!allocated) {
      failedProcesses.push(process.id);
      steps.push({
        processId: process.id,
        processSize: process.size,
        action: "failed",
        blocks: blocks.map((b) => ({ ...b })),
        message: `${process.id} failed after one complete circular search.`
      });
    }
  });

  const metrics = getMetrics(blocks, totalMemory, allocations, processes);
  return { memoryBlocks: blocks, allocations, failedProcesses, ...metrics, steps };
}
