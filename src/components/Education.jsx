import { useEffect, useRef } from 'react';

export default function Education() {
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
    <section className="education" id="education" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal">Academic Background</div>
        <h2 className="section-title reveal reveal-delay-1">Education</h2>

        <div className="education-card reveal reveal-delay-2">
          <div className="education-logo-wrap">NSUT</div>
          <div>
            <div className="education-degree">
              B.Tech — Mechanical Engineering
            </div>
            <div className="education-institution">
              Netaji Subhas University of Technology, Delhi
            </div>
            <div className="education-period">Currently Enrolled · 2024 — 2028 · <span style={{ color: 'var(--amber)' }}>CGPA: 8.83</span></div>
            <p className="education-detail">
              Studying mechanical systems, design, and engineering fundamentals at one of
              Delhi's top engineering universities — while simultaneously building software
              projects and shipping code on weekends. Because why choose one when you can do both?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
