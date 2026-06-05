import { useEffect, useRef } from 'react';

export default function About() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '8.83', label: 'CGPA at NSUT' },
    { number: '2+', label: 'Internships' },
    { number: '₹1L', label: 'Grant Won' },
    { number: '200+', label: 'FitBot Users' },
  ];

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <div className="section-label reveal">About Me</div>
            <h2 className="section-title reveal reveal-delay-1">
              Think.<br />Build.<br />Ship.
            </h2>

            <p className="reveal reveal-delay-2">
              I'm <strong>Apaar Shakti Kocher</strong> — a 19-year-old AI/ML engineer and developer
              from <span className="about-highlight">NSUT Delhi</span>. Driven by a passion for
              transforming ideas into digital realities, I'm constantly exploring and mastering
              emerging technologies.
            </p>

            <p className="reveal reveal-delay-3">
              With a strong focus on <strong>Artificial Intelligence and Data Science</strong>, I aim
              to build intelligent systems that solve real-world problems — from health-tech platforms
              winning grants to AI bots serving hundreds of users daily.
            </p>

            <p className="reveal reveal-delay-4">
              Two internships in, an 8.52 CGPA at NSUT, and projects that have shipped and
              actually landed — I'm just getting started.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat, i) => (
              <div className={`stat-card reveal reveal-delay-${i + 1}`} key={stat.label}>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
