export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        <div>
          <span className="eyebrow">ABOUT THE LAB</span>
          <h2>Learn by seeing the algorithm work.</h2>
          <p>This simulator is an educational tool for understanding contiguous memory allocation in Operating Systems. It combines input, algorithm execution, step-by-step tracing, visualization, metrics, comparison, and C implementations.</p>
        </div>
        <div className="learning-card">
          <h3>Learning Objectives</h3>
          <ul>
            <li>Understand contiguous memory allocation.</li>
            <li>Understand First Fit, Best Fit, Worst Fit and Next Fit.</li>
            <li>Visualize memory blocks and addresses.</li>
            <li>Analyze free memory and external fragmentation.</li>
            <li>Compare algorithm behavior on the same input.</li>
            <li>Connect OS theory with C implementation.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
