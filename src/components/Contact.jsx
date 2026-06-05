import { useEffect, useRef } from 'react';

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container contact-inner">
        <div className="section-label reveal" style={{ justifyContent: 'center' }}>
          Get In Touch
        </div>
        <h2 className="contact-big-text reveal reveal-delay-1">
          Let's Build<br />
          <span>Something.</span>
        </h2>
        <p className="contact-sub reveal reveal-delay-2">
          Whether it's an AI project, internship opportunity, freelance work,
          or just talking tech — I'm always open. Drop me a message.
        </p>

        <div className="contact-links reveal reveal-delay-3">
          <a
            href="mailto:apaar2771@gmail.com"
            className="contact-link primary"
            id="contact-email"
          >
            ✉ apaar2771@gmail.com
          </a>
          <a
            href="https://github.com/TactualCoder24/"
            target="_blank"
            rel="noreferrer"
            className="contact-link secondary"
            id="contact-github"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/apaarshakti-kocher-6981ba277/"
            target="_blank"
            rel="noreferrer"
            className="contact-link secondary"
            id="contact-linkedin"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
