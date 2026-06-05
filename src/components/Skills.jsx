import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    icon: '🤖',
    title: 'AI & ML',
    skills: ['Python', 'PyTorch', 'Scikit-Learn', 'NumPy', 'Pandas', 'AI Automation'],
  },
  {
    icon: '📊',
    title: 'Data Science',
    skills: ['Data Analysis', 'SQL', 'Data Pipelines', 'Model Training', 'Statistical Modelling', 'Excel'],
  },
  {
    icon: '🌐',
    title: 'Web Dev',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs', 'Responsive Design'],
  },
  {
    icon: '🔧',
    title: 'Dev Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva', 'Postman'],
  },
  {
    icon: '🎮',
    title: 'Game Dev',
    skills: ['Game Mechanics', 'UI/UX Flows', 'Agile Teamwork', 'Gameplay Testing', 'Cross-functional Collab'],
  },
  {
    icon: '⚙️',
    title: 'Other',
    skills: ['C++', 'n8n Agents', 'Workflow Automation', 'PR & Outreach', 'Sponsorship', 'Project Management'],
  },
];

export default function Skills() {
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
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal">Skills & Stack</div>
        <h2 className="section-title reveal reveal-delay-1">What I<br />Build With</h2>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div
              className={`skill-category reveal reveal-delay-${(i % 4) + 1}`}
              key={cat.title}
            >
              <div className="skill-category-icon">{cat.icon}</div>
              <div className="skill-category-title">{cat.title}</div>
              <div className="skill-tags">
                {cat.skills.map(skill => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
