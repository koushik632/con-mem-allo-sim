import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProcessInput from "./components/ProcessInput";
import AlgorithmSelector from "./components/AlgorithmSelector";
import MemoryVisualizer from "./components/MemoryVisualizer";
import SimulationControls from "./components/SimulationControls";
import Statistics from "./components/Statistics";
import AllocationTable from "./components/AllocationTable";
import Comparison from "./components/Comparison";
import AlgorithmGuide from "./components/AlgorithmGuide";
import CCodeViewer from "./components/CCodeViewer";
import About from "./components/About";
import Footer from "./components/Footer";
import { ALGORITHMS } from "./algorithms";

const Icon = ({ name, size = 20, strokeWidth = 2, className = "" }) => {
  const paths = {
    memory: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h10M7 17h4"/></>,
    play: <path d="m9 6 10 6-10 6V6Z"/>,
    pause: <><path d="M8 6v12M16 6v12"/></>,
    rotate: <><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 21v-5h5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6"/><path d="m9 7 .7-2h4.6l.7 2M6 7l1 14h10l1-14"/></>,
    shuffle: <><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></>,
    compare: <><rect x="4" y="5" width="6" height="14" rx="1"/><rect x="14" y="9" width="6" height="10" rx="1"/></>,
    chevronLeft: <path d="m14 6-6 6 6 6"/>,
    chevronRight: <path d="m10 6 6 6-6 6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    spark: <><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 16 .6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z"/></>,
    cpu: <><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></>
  };
  return <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.info}</svg>;
};


const exampleProcesses = [
  { id: "P1", size: "212" },
  { id: "P2", size: "417" },
  { id: "P3", size: "112" },
  { id: "P4", size: "426" }
];

function App() {
  const [totalMemory, setTotalMemory] = useState("1000");
  const [processes, setProcesses] = useState(exampleProcesses);
  const [selected, setSelected] = useState("First Fit");
  const [result, setResult] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [errors, setErrors] = useState([]);

  const steps = result?.steps || [];
  const currentStep = steps[stepIndex];
  const displayedBlocks = currentStep?.blocks || result?.memoryBlocks || [];
  const activeBlock = currentStep?.checkedBlock;

  const validate = () => {
    const list = [];
    const memory = Number(totalMemory);

    if (!Number.isFinite(memory) || memory <= 0) list.push("Total memory must be a positive number.");
    if (!processes.length) list.push("Add at least one process before running the simulation.");

    const ids = new Set();
    processes.forEach((p, index) => {
      const id = String(p.id || "").trim();
      const size = Number(p.size);
      if (!id) list.push(`Process ${index + 1}: Process ID cannot be empty.`);
      if (ids.has(id)) list.push(`Duplicate process ID: ${id}.`);
      ids.add(id);
      if (!Number.isFinite(size) || size <= 0) list.push(`${id || `Process ${index + 1}`}: size must be positive.`);
      if (Number.isFinite(size) && memory > 0 && size > memory) list.push(`${id || `Process ${index + 1}`}: size cannot exceed total memory.`);
    });
    setErrors(list);
    return list.length === 0;
  };

  const normalized = useMemo(() => processes.map((p) => ({ id: String(p.id).trim(), size: Number(p.size) })), [processes]);

  const run = () => {
    if (!validate()) return;
    const memory = Number(totalMemory);
    const fn = ALGORITHMS[selected];
    const output = fn(normalized, memory);
    setResult(output);
    setComparison(null);
    setStepIndex(0);
    setPlaying(false);
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const compareAll = () => {
    if (!validate()) return;
    const memory = Number(totalMemory);
    const output = {};
    Object.entries(ALGORITHMS).forEach(([name, fn]) => {
      output[name] = fn(normalized, memory);
    });
    setComparison(output);
    document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const loadExample = () => {
    setTotalMemory("1000");
    setProcesses(exampleProcesses);
    setSelected("First Fit");
    setErrors([]);
    setResult(null);
    setComparison(null);
    setPlaying(false);
  };

  const randomExample = () => {
    const memory = 1000;
    const count = 5 + Math.floor(Math.random() * 4);
    const next = Array.from({ length: count }, (_, i) => ({
      id: `P${i + 1}`,
      size: String(60 + Math.floor(Math.random() * 360))
    }));
    setTotalMemory(String(memory));
    setProcesses(next);
    setErrors([]);
    setResult(null);
    setComparison(null);
    setPlaying(false);
  };

  const clearInput = () => {
    setProcesses([{ id: "P1", size: "" }]);
    setResult(null);
    setComparison(null);
    setErrors([]);
    setPlaying(false);
  };

  const resetSimulation = () => {
    setResult(null);
    setComparison(null);
    setStepIndex(0);
    setPlaying(false);
    setErrors([]);
  };

  useEffect(() => {
    if (!playing || !steps.length) return;
    if (stepIndex >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStepIndex((i) => i + 1), 900);
    return () => clearTimeout(timer);
  }, [playing, stepIndex, steps.length]);

  return (
    <div>
      <Navbar />
      <main>
        <Hero />

        <section className="project-status">
          <div><Icon name="cpu" size={18}/><span><strong>Interactive OS Lab</strong> · Client-side simulation</span></div>
          <span className="status-dot"><i></i> Ready</span>
        </section>

        <section id="simulator" className="section simulator-section">
          <div className="section-heading">
            <span className="eyebrow">SIMULATOR</span>
            <h2>Build your memory experiment</h2>
            <p>Enter memory and process sizes. The browser calculates every allocation from scratch.</p>
          </div>

          <div className="top-inputs">
            <label className="memory-input">
              <span>Total Memory</span>
              <div><input type="number" min="1" value={totalMemory} onChange={(e) => setTotalMemory(e.target.value)} /><b>KB</b></div>
            </label>
            <div className="quick-actions">
              <button className="secondary-btn" onClick={loadExample}><Icon name="rotate" size={17}/> Load Example</button>
              <button className="secondary-btn" onClick={randomExample}><Icon name="shuffle" size={17}/> Random Example</button>
              <button className="ghost-btn" onClick={clearInput}><Icon name="trash" size={17}/> Clear All</button>
            </div>
          </div>

          <ProcessInput processes={processes} setProcesses={setProcesses} totalMemory={Number(totalMemory)} />

          {errors.length > 0 && <div className="error-box">{errors.map((e) => <div key={e}>• {e}</div>)}</div>}

          <div className="section-heading compact alg-heading">
            <div><span className="eyebrow">CHOOSE A STRATEGY</span><h3>Allocation Algorithm</h3></div>
            <span className="selected-pill">{selected}</span>
          </div>
          <AlgorithmSelector selected={selected} setSelected={setSelected} />

          <div className="run-row">
            <button className="primary-btn large" onClick={run}><Icon name="play" size={18}/> Run Simulation</button>
            <button className="ghost-btn large" onClick={resetSimulation}><Icon name="rotate" size={18}/> Reset Simulation</button>
          </div>
        </section>

        <section id="results" className="section results-section">
          <div className="section-heading">
            <span className="eyebrow">LIVE TRACE</span>
            <h2>Memory Visualization</h2>
            <p>{currentStep?.message || "Run a simulation to generate an algorithm trace."}</p>
          </div>

          <div className="visual-card">
            <MemoryVisualizer blocks={displayedBlocks} totalMemory={Number(totalMemory)} activeBlock={activeBlock} />
            <SimulationControls
              stepIndex={stepIndex}
              stepCount={steps.length}
              playing={playing}
              setPlaying={setPlaying}
              onPrev={() => setStepIndex((i) => Math.max(0, i - 1))}
              onNext={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
              onReset={() => { setStepIndex(0); setPlaying(false); }}
            />
          </div>

          <Statistics metrics={result} />
          <AllocationTable processes={normalized} result={result} />
        </section>

        <section id="compare" className="section">
          <div className="section-heading">
            <span className="eyebrow">SAME INPUT • FOUR STRATEGIES</span>
            <h2>Compare Algorithms</h2>
            <p>Every algorithm receives exactly the same total memory and process order.</p>
          </div>
          <button className="primary-btn large" onClick={compareAll}><Icon name="compare" size={18}/> Compare All Algorithms</button>
          <div className="compare-spacer"><Comparison comparison={comparison} totalMemory={Number(totalMemory)} /></div>
        </section>

        <AlgorithmGuide />
        <CCodeViewer />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
