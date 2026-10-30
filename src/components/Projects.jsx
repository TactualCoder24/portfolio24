import { useEffect, useRef } from 'react';

const langColors = {
  Python: '#3776ab',
  JavaScript: '#f7df1e',
  'C#': '#9b4f96',
  HTML: '#e34c26',
  'AI/ML': '#f5a623',
  Multi: '#a78bfa',
};

// Order matters for the 3-column grid: each featured card (spans 2) is
// followed by one regular card so every row fills.
const projects = [
  {
    id: '01',
    name: 'DocuMedic',
    desc: 'All-stack health-tech platform that won a ₹1 Lakh grant at Delhi Startup Yatra and was selected among the top 100 startups. Supports 500+ active healthcare queries monthly with high-accuracy medical record organisation, automated patient-documentation workflows, and HIPAA-conscious data design across Python, web, and automation layers.',
    lang: 'Multi',
    topics: ['HealthTech', 'AI', 'Grant Winner', 'Full Stack'],
    href: 'https://documedic.in',
    linkLabel: 'See Demo',
    featured: true,
  },
  {
    id: '02',
    name: 'Vehicle Dynamics Simulator',
    desc: 'Longitudinal vehicle dynamics simulator that computes braking distance, stopping time, axle load transfer, wheel lock-up, traction limits and standing-start acceleration. Served through a Flask API with an HTML front end, plus a Streamlit version and seven Matplotlib parameter studies.',
    lang: 'Python',
    topics: ['Simulation', 'Mechanical', 'Flask', 'Streamlit'],
    href: 'https://github.com/TactualCoder24/mechanical-simulation',
    linkLabel: 'View Repo',
    featured: false,
  },
  {
    id: '03',
    name: 'Innfetch',
    desc: 'Innfetch turns plant documents into plain-English answers. It reads manuals, work orders, SOPs, inspection reports, and regulations once, then helps field technicians, maintenance engineers, and compliance officers find the right answer fast with source-backed results.',
    lang: 'Multi',
    topics: ['Plant Ops', 'AI Search', 'Compliance', 'Demo'],
    href: 'https://innfetch.vercel.app/',
    linkLabel: 'Open Demo',
    featured: true,
  },
  {
    id: '04',
    name: 'FitBot',
    desc: 'AI-powered Discord fitness coach with 200+ active monthly users. Personalises workout routines, nutrition tips, and progress tracking — reducing fitness query response time by 60% through intelligent automation and natural language understanding.',
    lang: 'Python',
    topics: ['AI', 'Discord Bot', 'Automation', 'NLP'],
    href: 'https://github.com/TactualCoder24/Mentibot',
    linkLabel: 'View Repo',
    featured: false,
  },
  {
    id: '05',
    name: 'Janadesh',
    desc: "Election seat simulator for India's Lok Sabha (1951–2024) and 30+ state assemblies. Swing the vote, build alliances, and watch seats change hands on constituency maps; Monte Carlo odds mode gives seat ranges and majority chances, and any future election can be simulated. English and Hindi. Simulation only, not real results or forecasts.",
    lang: 'HTML',
    topics: ['Elections', 'Simulation', 'Data Viz', 'English + Hindi'],
    href: 'https://janadesh-smoky.vercel.app',
    linkLabel: 'See Demo',
    featured: true,
  },
  {
    id: '06',
    name: 'AI Model Making',
    desc: 'End-to-end AI model training and deployment pipeline — from dataset preparation to inference. Exploring practical machine learning with PyTorch and Scikit-Learn for real-world use cases.',
    lang: 'Python',
    topics: ['ML', 'PyTorch', 'Scikit-Learn', 'Training'],
    href: 'https://github.com/TactualCoder24/ai_modelmaking',
    linkLabel: 'View Repo',
    featured: false,
  },
  {
    id: '07',
    name: 'HealLoop',
    desc: 'Closed-loop predictive maintenance on all four NASA C-MAPSS turbofan subsets (FD001–FD004): ingest sensor streams, detect degradation, estimate calibrated remaining useful life, triage, and auto-create work orders. No LLM anywhere — the agent is plain Python rules, with a human always making the safe-stop call. Built with LightGBM, MLflow, Streamlit and Docker.',
    lang: 'Python',
    topics: ['Predictive Maintenance', 'MLOps', 'NASA C-MAPSS', 'Streamlit'],
    href: 'https://github.com/TactualCoder24/-HealLoop',
    linkLabel: 'View Repo',
    featured: true,
  },
  {
    id: '08',
    name: 'n8n AI Agents',
    desc: 'Intelligent multi-step automation agents built on n8n — orchestrating AI workflows, API integrations, and no-code automation pipelines for productivity and business logic.',
    lang: 'AI/ML',
    topics: ['AI Agents', 'n8n', 'Automation', 'No-Code'],
    href: 'https://github.com/TactualCoder24/n8n-agents-',
    linkLabel: 'View Repo',
    featured: false,
  },
  {
    id: '09',
    name: 'IPL Analytics 2026',
    desc: 'Full-stack IPL analytics dashboard. Random Forest models trained on ball-by-ball data from every season, served through a FastAPI backend and a React + TypeScript frontend — team strength scores, player and venue insights, and a live win-probability and final-score predictor.',
    lang: 'Multi',
    topics: ['ML', 'FastAPI', 'React', 'Sports Analytics'],
    href: 'https://github.com/TactualCoder24/ipl2026',
    linkLabel: 'View Repo',
    featured: true,
  },
  {
    id: '10',
    name: 'VidvaSAI',
    desc: 'A stealth personal project currently in development — pushing the limits of what a 19-year-old solo builder can ship. Details TBA. Watch this space.',
    lang: 'Multi',
    topics: ['Personal', 'Experimental', 'Stealth'],
    href: 'https://vidvasai.vercel.app/',
    linkLabel: 'See Demo',
    featured: false,
  },
];

export default function Projects() {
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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects-header">
          <div>
            <div className="section-label reveal">Selected Work</div>
            <h2 className="section-title reveal reveal-delay-1">Projects</h2>
          </div>
          <a
            href="https://github.com/TactualCoder24/"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary reveal reveal-delay-2"
            id="view-all-github"
            style={{ alignSelf: 'flex-end' }}
          >
            All on GitHub ↗
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div
              className={`project-card reveal reveal-delay-${(i % 3) + 1} ${proj.featured ? 'featured' : ''}`}
              key={proj.id}
            >
              <div className="project-number">{proj.id}</div>
              <h3 className="project-name">{proj.name}</h3>
              <div className="project-topics">
                {proj.topics.map(t => (
                  <span className="project-topic" key={t}>{t}</span>
                ))}
              </div>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-footer">
                <div className="project-lang">
                  <span
                    className="lang-dot"
                    style={{ background: langColors[proj.lang] || '#f5a623' }}
                  />
                  {proj.lang}
                </div>
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  {proj.linkLabel} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
