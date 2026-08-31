export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero section">
      <div className="hero-copy">
        <span className="eyebrow">OPERATING SYSTEMS • INTERACTIVE LAB</span>
        <h1>Contiguous Memory <span>Allocation</span> Simulator</h1>
        <p className="hero-subtitle">
          Visualize, simulate and compare memory allocation algorithms interactively.
        </p>
        <p className="hero-text">
          Learn how processes occupy memory using First Fit, Best Fit, Worst Fit and Next Fit.
          Every result is calculated from your input, so you can see exactly why an allocation succeeds or fails.
        </p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => scrollTo("simulator")}>Start Simulation</button>
          <button className="secondary-btn" onClick={() => scrollTo("algorithms")}>Explore Algorithms</button>
        </div>
      </div>
      <div className="hero-memory">
        <div className="mini-title">LIVE MEMORY IDEA</div>
        <div className="mini-memory">
          <div className="mini-free">FREE<br/><small>180 KB</small></div>
          <div className="mini-process">P1<br/><small>220 KB</small></div>
          <div className="mini-free">FREE<br/><small>100 KB</small></div>
          <div className="mini-process">P2<br/><small>300 KB</small></div>
          <div className="mini-free">FREE<br/><small>200 KB</small></div>
        </div>
        <div className="address-row"><span>0</span><span>1000 KB</span></div>
      </div>
    </section>
  );
}
