export default function AllocationTable({ processes, result }) {
  if (!result) return null;
  const byId = Object.fromEntries(result.allocations.map((a) => [a.processId, a]));

  return (
    <div className="table-card">
      <div className="section-heading compact"><div><span className="eyebrow">RESULT</span><h3>Allocation Details</h3></div></div>
      <div className="process-table-wrap">
        <table className="data-table">
          <thead><tr><th>Process</th><th>Requested</th><th>Allocated</th><th>Start</th><th>End</th><th>Status</th><th>Block</th></tr></thead>
          <tbody>
            {processes.map((p) => {
              const a = byId[p.id];
              return <tr key={p.id}>
                <td><strong>{p.id}</strong></td><td>{p.size} KB</td>
                <td>{a ? `${a.allocatedSize} KB` : "—"}</td>
                <td>{a ? a.startAddress : "—"}</td><td>{a ? a.endAddress : "—"}</td>
                <td><span className={`status ${a ? "ok" : "failed"}`}>{a ? "Allocated" : "Failed"}</span></td>
                <td>{a ? a.block : "—"}</td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
