export default function MemoryVisualizer({ blocks, totalMemory, activeBlock }) {
  if (!blocks?.length) return <div className="empty-memory">Run a simulation to visualize memory.</div>;

  return (
    <div className="memory-shell">
      <div className="memory-scale"><span>0 KB</span><span>{totalMemory} KB</span></div>
      <div className="memory-map" aria-label="Memory map">
        {blocks.map((block, index) => {
          const percent = Math.max((block.size / totalMemory) * 100, 2.5);
          const active = activeBlock === index;
          return (
            <div
              key={block.id}
              className={`memory-block ${block.type} ${active ? "active" : ""}`}
              style={{ flexBasis: `${percent}%` }}
              title={`${block.type === "free" ? "FREE" : block.processId}: ${block.size} KB`}
            >
              <strong>{block.type === "free" ? "FREE" : block.processId}</strong>
              <span>{block.size} KB</span>
              <small>{block.startAddress} – {block.endAddress}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}
