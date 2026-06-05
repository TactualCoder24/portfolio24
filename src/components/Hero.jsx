export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid-bg" />
      <div className="hero-glow" />
      <div className="hero-glow-2" />

      <div className="container hero-content">
        <div className="hero-eyebrow">
          Available for Internships &amp; Collaborations
        </div>

        <h1 className="hero-name">
          Apaar
          <span className="accent">Shakti</span>
          Kocher
        </h1>

        <div className="hero-role">
          <div className="hero-role-divider" />
          <p className="hero-role-text">
            19-year-old AI/ML engineer & developer building intelligent systems
            that solve real problems. NSUT Mechanical Engineering student
            with a relentless drive to ship things that matter.
          </p>
        </div>

        <div className="hero-tags">
          {['AI / ML', 'Data Science', 'Web Dev', 'NSUT', 'Mech Engg', '2× Internships', '₹1L Grant'].map(tag => (
            <span className="hero-tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary" id="hero-view-work">
            View Work →
          </a>
          <a href="https://github.com/TactualCoder24/" className="btn-secondary" target="_blank" rel="noreferrer" id="hero-github">
            GitHub ↗
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
