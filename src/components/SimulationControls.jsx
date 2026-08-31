export default function SimulationControls({ stepIndex, stepCount, playing, setPlaying, onPrev, onNext, onReset }) {
  const safeIndex = stepCount ? stepIndex + 1 : 0;

  return (
    <div className="controls">
      <div className="step-label">Step <strong>{safeIndex}</strong> of {stepCount}</div>
      <div className="control-buttons">
        <button className="secondary-btn small" onClick={onPrev} disabled={stepIndex <= 0}>Previous</button>
        <button className="primary-btn small" onClick={() => setPlaying(!playing)} disabled={!stepCount}>
          {playing ? "Pause" : "Play"}
        </button>
        <button className="secondary-btn small" onClick={onNext} disabled={stepIndex >= stepCount - 1}>Next</button>
        <button className="ghost-btn small" onClick={onReset}>Reset</button>
      </div>
    </div>
  );
}
