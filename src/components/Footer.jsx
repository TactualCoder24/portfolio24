export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          © {year} <span>Apaar Shakti Kocher</span>
        </div>
      <div className="footer-right" style={{ display: 'flex', gap: '1.5rem' }}>
        <a
          href="https://github.com/TactualCoder24/"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--white-dim)', textDecoration: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.08em' }}
        >
          @TactualCoder24
        </a>
        <a
          href="https://www.linkedin.com/in/apaarshakti-kocher-6981ba277/"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--white-dim)', textDecoration: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.08em' }}
        >
          LinkedIn
        </a>
      </div>
      </div>
    </footer>
  );
}
