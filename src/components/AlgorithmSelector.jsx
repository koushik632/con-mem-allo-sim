const algorithmInfo = {
  "First Fit": "First suitable block from the beginning.",
  "Best Fit": "Smallest suitable free block.",
  "Worst Fit": "Largest suitable free block.",
  "Next Fit": "First suitable block from the current pointer."
};

export default function AlgorithmSelector({ selected, setSelected }) {
  return (
    <div className="algorithm-grid">
      {Object.entries(algorithmInfo).map(([name, description]) => (
        <button key={name}
          className={`algorithm-card ${selected === name ? "selected" : ""}`}
          onClick={() => setSelected(name)}
          aria-pressed={selected === name}>
          <span className="algorithm-number">{name === "First Fit" ? "01" : name === "Best Fit" ? "02" : name === "Worst Fit" ? "03" : "04"}</span>
          <strong>{name}</strong>
          <span>{description}</span>
          <b>{selected === name ? "Selected" : "Select"}</b>
        </button>
      ))}
    </div>
  );
}
