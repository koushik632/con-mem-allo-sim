export default function ProcessInput({ processes, setProcesses, totalMemory }) {
  const update = (index, field, value) => {
    setProcesses((current) => current.map((p, i) => i === index ? { ...p, [field]: value } : p));
  };

  const add = () => {
    const nextNumber = processes.length + 1;
    setProcesses([...processes, { id: `P${nextNumber}`, size: "" }]);
  };

  const remove = (index) => setProcesses(processes.filter((_, i) => i !== index));

  return (
    <div className="input-card">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">INPUT</span>
          <h3>Process Queue</h3>
        </div>
        <span className="count-badge">{processes.length} processes</span>
      </div>

      <div className="process-table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Process ID</th><th>Process Size (KB)</th><th>Action</th></tr>
          </thead>
          <tbody>
            {processes.map((p, index) => (
              <tr key={`${p.id}-${index}`}>
                <td>
                  <input aria-label={`Process ${index + 1} ID`} value={p.id}
                    onChange={(e) => update(index, "id", e.target.value)} />
                </td>
                <td>
                  <input aria-label={`Process ${index + 1} size`} type="number" min="1"
                    max={totalMemory || undefined} value={p.size}
                    onChange={(e) => update(index, "size", e.target.value)} />
                </td>
                <td>
                  <button className="text-btn danger" onClick={() => remove(index)}
                    disabled={processes.length === 1}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="add-btn" onClick={add}>+ Add Process</button>
    </div>
  );
}
