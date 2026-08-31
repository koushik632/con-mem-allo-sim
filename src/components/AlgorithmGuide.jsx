const guide = [
  {
    name: "First Fit", rule: "First suitable hole", complexity: "O(P × B)",
    simple: "Start at the beginning and stop at the first free block that is big enough.",
    example: "Free: 100, 500, 200. Process: 180 → choose 500, because it is the first suitable hole.",
    pros: "Simple and usually quick.",
    cons: "Can leave many small holes near the beginning."
  },
  {
    name: "Best Fit", rule: "Smallest suitable hole", complexity: "O(P × B)",
    simple: "Look at every free block and choose the smallest one that can hold the process.",
    example: "Free: 100, 500, 200. Process: 180 → choose 200 because it wastes less space.",
    pros: "Can reduce the leftover space for an individual allocation.",
    cons: "Must search more blocks and can create many tiny holes."
  },
  {
    name: "Worst Fit", rule: "Largest suitable hole", complexity: "O(P × B)",
    simple: "Look for the largest free block and place the process there.",
    example: "Free: 100, 500, 200. Process: 180 → choose 500.",
    pros: "Leaves a relatively large remainder after using a large hole.",
    cons: "Can waste large holes and is usually more search-intensive."
  },
  {
    name: "Next Fit", rule: "First suitable hole from pointer", complexity: "O(P × B)",
    simple: "Like First Fit, but the next search starts near where the previous search/placement left off.",
    example: "If the pointer is near block 3, search block 3, then 4, then wrap to 1.",
    pros: "Avoids repeatedly scanning from the beginning.",
    cons: "The starting position can affect the result."
  }
];

export default function AlgorithmGuide() {
  return (
    <section id="algorithms" className="section">
      <div className="section-heading">
        <span className="eyebrow">LEARN THE LOGIC</span>
        <h2>Contiguous Memory Allocation Algorithms Guide</h2>
        <p>Read the rule first, then use the simulator to watch the same rule operate step by step.</p>
      </div>
      <div className="guide-grid">
        {guide.map((g) => <article className="guide-card" key={g.name}>
          <div className="guide-top"><h3>{g.name}</h3><span>{g.complexity}</span></div>
          <p><strong>Rule:</strong> {g.rule}</p>
          <p><strong>How it works:</strong> {g.simple}</p>
          <p><strong>Example:</strong> {g.example}</p>
          <div className="pros-cons"><p><strong>Advantage:</strong> {g.pros}</p><p><strong>Disadvantage:</strong> {g.cons}</p></div>
        </article>)}
      </div>

      <div className="reference-card">
        <h3>Quick Comparison Guide</h3>
        <div className="process-table-wrap">
          <table className="data-table">
            <thead><tr><th>Algorithm</th><th>Selection</th><th>Search</th><th>Typical idea</th><th>Main risk</th></tr></thead>
            <tbody>
              <tr><td>First Fit</td><td>First suitable</td><td>From beginning</td><td>Fast/simple</td><td>Early fragmentation</td></tr>
              <tr><td>Best Fit</td><td>Smallest suitable</td><td>All free blocks</td><td>Smallest leftover</td><td>Tiny holes</td></tr>
              <tr><td>Worst Fit</td><td>Largest suitable</td><td>All free blocks</td><td>Keep large remainder</td><td>Consumes large holes</td></tr>
              <tr><td>Next Fit</td><td>First suitable</td><td>From pointer, wraps</td><td>Continue from last position</td><td>Pointer-dependent result</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
