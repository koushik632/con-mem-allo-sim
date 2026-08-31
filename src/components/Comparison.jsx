import MemoryVisualizer from "./MemoryVisualizer";

export default function Comparison({ comparison, totalMemory }) {
  if (!comparison) {
    return <div className="empty-state">Run “Compare All Algorithms” to see the same input processed by all four algorithms.</div>;
  }

  const results = Object.entries(comparison);
  const maxSuccess = Math.max(...results.map(([, r]) => r.successfulAllocations), 1);
  const maxUtil = Math.max(...results.map(([, r]) => r.utilization), 1);
  const maxFrag = Math.max(...results.map(([, r]) => r.externalFragmentation), 1);

  const bestFor = (key, lower = false) => {
    const values = results.map(([, r]) => r[key]);
    const target = lower ? Math.min(...values) : Math.max(...values);
    return results.filter(([, r]) => r[key] === target).map(([name]) => name);
  };

  const winners = {
    successfulAllocations: bestFor("successfulAllocations"),
    utilization: bestFor("utilization"),
    externalFragmentation: bestFor("externalFragmentation", true)
  };

  const summary = [
    `Highest successful allocations: ${winners.successfulAllocations.join(" and ")}.`,
    `Highest memory utilization: ${winners.utilization.join(" and ")}.`,
    `Lowest external fragmentation: ${winners.externalFragmentation.join(" and ")}.`,
    "These winners are based only on the current input; no algorithm is universally best."
  ];

  return (
    <div className="comparison-content">
      <div className="comparison-table-wrap">
        <table className="data-table comparison-table">
          <thead><tr><th>Algorithm</th><th>Success</th><th>Failed</th><th>Allocated</th><th>Free</th><th>Utilization</th><th>Free Blocks</th><th>Largest Free</th><th>External Frag.</th></tr></thead>
          <tbody>
            {results.map(([name, r]) => <tr key={name}>
              <td><strong>{name}</strong></td>
              <td className={winners.successfulAllocations.includes(name) ? "winner" : ""}>{r.successfulAllocations}</td>
              <td>{r.failedAllocations}</td><td>{r.allocatedMemory} KB</td><td>{r.freeMemory} KB</td>
              <td className={winners.utilization.includes(name) ? "winner" : ""}>{r.utilization.toFixed(1)}%</td>
              <td>{r.freeBlockCount}</td><td>{r.largestFreeBlock} KB</td>
              <td className={winners.externalFragmentation.includes(name) ? "winner" : ""}>{r.externalFragmentation} KB</td>
            </tr>)}
          </tbody>
        </table>
      </div>

      <div className="summary-box">
        <strong>Input-dependent conclusion</strong>
        {summary.map((line) => <p key={line}>• {line}</p>)}
      </div>

      <div className="bar-section">
        <h3>Visual Comparison</h3>
        {[
          ["Successful Allocations", "successfulAllocations", maxSuccess],
          ["Memory Utilization", "utilization", maxUtil],
          ["External Fragmentation", "externalFragmentation", maxFrag]
        ].map(([label, key, max]) => (
          <div className="metric-bars" key={key}>
            <h4>{label}</h4>
            {results.map(([name, r]) => <div className="bar-row" key={name}>
              <span>{name}</span>
              <div className="bar-track"><i style={{ width: `${max ? (r[key] / max) * 100 : 0}%` }} /></div>
              <b>{key === "utilization" ? `${r[key].toFixed(1)}%` : r[key]}</b>
            </div>)}
          </div>
        ))}
      </div>

      <div className="comparison-maps">
        {results.map(([name, r]) => <div className="map-card" key={name}>
          <h3>{name}</h3>
          <MemoryVisualizer blocks={r.memoryBlocks} totalMemory={totalMemory} />
        </div>)}
      </div>
    </div>
  );
}
