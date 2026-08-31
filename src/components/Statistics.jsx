const items = [
  ["Total Memory", "totalMemory", "KB"],
  ["Allocated Memory", "allocatedMemory", "KB"],
  ["Free Memory", "freeMemory", "KB"],
  ["Memory Utilization", "utilization", "%"],
  ["Successful Allocations", "successfulAllocations", ""],
  ["Failed Allocations", "failedAllocations", ""],
  ["Free Blocks", "freeBlockCount", ""],
  ["Largest Free Block", "largestFreeBlock", "KB"],
  ["External Fragmentation", "externalFragmentation", "KB"]
];

export default function Statistics({ metrics }) {
  if (!metrics) return null;
  return (
    <div className="stats-grid">
      {items.map(([label, key, unit]) => (
        <div className="stat-card" key={key}>
          <span>{label}</span>
          <strong>{typeof metrics[key] === "number" ? metrics[key].toFixed(key === "utilization" ? 1 : 0) : 0}{unit && <small> {unit}</small>}</strong>
          {key === "utilization" && <div className="progress"><i style={{ width: `${Math.min(metrics.utilization, 100)}%` }} /></div>}
        </div>
      ))}
    </div>
  );
}
