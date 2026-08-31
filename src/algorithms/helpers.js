export function cloneBlocks(blocks) {
  return blocks.map((block) => ({ ...block }));
}

export function getMetrics(blocks, totalMemory, allocations, processes) {
  const allocatedMemory = blocks
    .filter((b) => b.type === "allocated")
    .reduce((sum, b) => sum + b.size, 0);

  const freeBlocks = blocks.filter((b) => b.type === "free");
  const freeMemory = freeBlocks.reduce((sum, b) => sum + b.size, 0);
  const largestFreeBlock = freeBlocks.length
    ? Math.max(...freeBlocks.map((b) => b.size))
    : 0;

  const failedAllocations = processes.length - allocations.length;
  const externalFragmentation = Math.max(0, freeMemory - largestFreeBlock);

  return {
    totalMemory,
    allocatedMemory,
    freeMemory,
    utilization: totalMemory ? (allocatedMemory / totalMemory) * 100 : 0,
    successfulAllocations: allocations.length,
    failedAllocations: failedAllocations,
    freeBlockCount: freeBlocks.length,
    largestFreeBlock,
    externalFragmentation
  };
}

export function splitBlock(blocks, index, process) {
  const block = blocks[index];
  const allocated = {
    id: `${process.id}-block`,
    type: "allocated",
    processId: process.id,
    size: process.size,
    startAddress: block.startAddress,
    endAddress: block.startAddress + process.size - 1
  };

  const result = [...blocks];
  if (block.size === process.size) {
    result[index] = allocated;
  } else {
    const free = {
      id: `free-${Date.now()}-${Math.random()}`,
      type: "free",
      processId: null,
      size: block.size - process.size,
      startAddress: allocated.endAddress + 1,
      endAddress: block.endAddress
    };
    result.splice(index, 1, allocated, free);
  }
  return result;
}

export function makeInitialBlocks(totalMemory) {
  return [{
    id: "free-0",
    type: "free",
    processId: null,
    size: totalMemory,
    startAddress: 0,
    endAddress: totalMemory - 1
  }];
}

export function allocationRecord(process, block, blockNumber) {
  return {
    processId: process.id,
    requestedSize: process.size,
    allocatedSize: process.size,
    startAddress: block.startAddress,
    endAddress: block.startAddress + process.size - 1,
    status: "Allocated",
    block: blockNumber
  };
}
