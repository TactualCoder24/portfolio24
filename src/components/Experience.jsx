import { useEffect, useRef } from 'react';

const experiences = [
  {
    period: 'Jan 2023 — Mar 2023',
    role: 'GameDev Intern',
    company: 'GameAlon Studios',
    desc: 'Programmed core game mechanics and UI/UX flows for a client project within a 4-person agile team, achieving a 90% passive-use testing satisfaction rate. Collaborated cross-functionally with 6 designers and developers, driving a 30% improvement in gameplay smoothness and reducing in-game errors by 20%.',
    tags: ['Game Mechanics', 'UI/UX', 'Agile', 'C#', 'Cross-functional', 'QA Testing'],
  },
  {
    period: 'Oct 2022 — Dec 2022',
    role: 'Freelance Intern',
    company: 'Experiment Labs',
    desc: 'Managed PR, sponsorship outreach, and web development as a freelancer for multiple clients. Secured sponsorships and facilitated brand collaborations to boost client visibility. Built and optimised 5+ interactive websites, increasing client engagement by 40% on average.',
    tags: ['Web Dev', 'PR & Outreach', 'Sponsorships', 'Brand Collab', 'JavaScript', 'UX'],
  },
];

export default function Experience() {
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

  return (
    <section className="experience" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal">Work History</div>
        <h2 className="section-title reveal reveal-delay-1">Experience</h2>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div className={`timeline-item reveal reveal-delay-${i + 2}`} key={exp.role}>
              <div className="timeline-period">{exp.period}</div>
              <div className="timeline-role">{exp.role}</div>
              <div className="timeline-company">{exp.company}</div>
              <p className="timeline-desc">{exp.desc}</p>
              <div className="timeline-tags">
                {exp.tags.map(tag => (
                  <span className="timeline-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
