import { useState } from "react";
import { cPrograms } from "../data/cPrograms";

export default function CCodeViewer() {
  const [selected, setSelected] = useState("First Fit");
  const [copied, setCopied] = useState(false);
  const program = cPrograms[selected];

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(program.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([program.code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selected.toLowerCase().replaceAll(" ", "-")}.c`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="c-programs" className="section">
      <div className="section-heading">
        <span className="eyebrow">THEORY → CODE</span>
        <h2>C Programming Implementations</h2>
        <p>Use the simulator to understand the idea, then inspect the corresponding C implementation.</p>
      </div>

      <div className="code-tabs">
        {Object.keys(cPrograms).map((name) => <button key={name} className={selected === name ? "active" : ""} onClick={() => setSelected(name)}>{name}</button>)}
      </div>

      <div className="code-card">
        <div className="code-toolbar"><strong>{selected}.c</strong><div><button className="secondary-btn small" onClick={copyCode}>{copied ? "Code copied successfully!" : "Copy Code"}</button><button className="primary-btn small" onClick={download}>Download .c</button></div></div>
        <pre><code>{program.code}</code></pre>
        <div className="code-explanation">
          <div><strong>What this program does</strong><p>{program.explanation}</p></div>
          <div><strong>Expected input/output</strong><p>{program.io}</p></div>
        </div>
      </div>
    </section>
  );
}
