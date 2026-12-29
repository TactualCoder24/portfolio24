import { useEffect, useRef } from 'react';

// Order matters for the 3-column grid: the first row is three regular cards,
// then each featured card (spans 2) is followed by one regular card so every
// row fills.
const projects = [
  {
    id: '01',
    name: 'DocuMedic',
    desc: 'All-stack health-tech platform that won a ₹1 Lakh grant at Delhi Startup Yatra and was selected among the top 100 startups. Supports 500+ active healthcare queries monthly with high-accuracy medical record organisation, automated patient-documentation workflows, and HIPAA-conscious data design across Python, web, and automation layers.',
    topics: ['HealthTech', 'AI', 'Grant Winner', 'Full Stack'],
    tech: ['React', 'TypeScript', 'Supabase', 'Gemini API', 'Vite'],
    live: 'https://documedic.in',
    repo: 'https://github.com/TactualCoder24/final-documedic-',
    featured: false,
  },
  {
    id: '02',
    name: 'Janadesh',
    desc: "Election seat simulator for India's Lok Sabha (1951–2024) and 30+ state assemblies. Swing the vote, build alliances, and watch seats change hands on constituency maps; Monte Carlo odds mode gives seat ranges and majority chances, and any future election can be simulated. English and Hindi. Simulation only, not real results or forecasts.",
    topics: ['Elections', 'Simulation', 'Data Viz', 'English + Hindi'],
    tech: ['JavaScript', 'D3.js', 'Python', 'HTML/CSS', 'PWA'],
    live: 'https://janadesh-smoky.vercel.app',
    repo: 'https://github.com/TactualCoder24/janadesh',
    featured: false,
  },
  {
    id: '03',
    name: 'Innfetch',
    desc: 'Innfetch turns plant documents into plain-English answers. It reads manuals, work orders, SOPs, inspection reports, and regulations once, then helps field technicians, maintenance engineers, and compliance officers find the right answer fast with source-backed results.',
    topics: ['Plant Ops', 'AI Search', 'Compliance'],
    tech: ['Next.js', 'TypeScript', 'Gemini API', 'Supabase', 'Tailwind CSS'],
    live: 'https://innfetch.vercel.app/',
    repo: 'https://github.com/TactualCoder24/plantmind',
    featured: false,
  },
  {
    id: '04',
    name: 'CricketExpro',
    desc: 'Every IPL player, scorecard and record since 2008, plus a ball-by-ball simulator that plays the 2027 season 20,000 times to give title and playoff odds. Trained on 1,243 IPL matches and about 7,000 other T20s. Type a scenario like “Bumrah injured, turning pitch at Chepauk” and the season is replayed that way. Model accuracy on unseen seasons is published on the site.',
    topics: ['Simulation', 'ML', 'Sports Analytics', 'Data Viz'],
    tech: ['JavaScript', 'Python', 'pandas', 'statsmodels', 'C'],
    live: 'https://cricketexpro-model.vercel.app',
    repo: 'https://github.com/TactualCoder24/cricketexpro',
    featured: true,
  },
  {
    id: '05',
    name: 'IPL Analytics 2026',
    desc: 'Full-stack IPL analytics dashboard. Random Forest models trained on ball-by-ball data from every season, served through a FastAPI backend and a React + TypeScript frontend — team strength scores, player and venue insights, and a live win-probability and final-score predictor.',
    topics: ['ML', 'Sports Analytics', 'Dashboard'],
    tech: ['Python', 'FastAPI', 'scikit-learn', 'React', 'TypeScript', 'SQLite'],
    repo: 'https://github.com/TactualCoder24/ipl2026',
    featured: false,
  },
  {
    id: '06',
    name: 'HealLoop',
    desc: 'Closed-loop predictive maintenance on all four NASA C-MAPSS turbofan subsets (FD001–FD004): ingest sensor streams, detect degradation, estimate calibrated remaining useful life, triage, and auto-create work orders. No LLM anywhere — the agent is plain Python rules, with a human always making the safe-stop call. Built with LightGBM, MLflow, Streamlit and Docker.',
    topics: ['Predictive Maintenance', 'MLOps', 'NASA C-MAPSS'],
    tech: ['Python', 'LightGBM', 'scikit-learn', 'MLflow', 'Streamlit', 'Docker'],
    repo: 'https://github.com/TactualCoder24/-HealLoop',
    featured: true,
  },
  {
    id: '07',
    name: 'Vehicle Dynamics Simulator',
    desc: 'Longitudinal vehicle dynamics simulator that computes braking distance, stopping time, axle load transfer, wheel lock-up, traction limits and standing-start acceleration. Served through a Flask API with an HTML front end, plus a Streamlit version and seven Matplotlib parameter studies.',
    topics: ['Simulation', 'Mechanical'],
    tech: ['Python', 'Flask', 'NumPy', 'Matplotlib', 'Streamlit'],
    repo: 'https://github.com/TactualCoder24/mechanical-simulation',
    featured: false,
  },
  {
    id: '08',
    name: 'Drishti Control Room',
    desc: 'Interactive planning dashboard for a three-year, ₹150 Cr supply chain programme. Set service targets, split the budget, stress-test returns across 18 scenarios, and run the weekly cycle with early warnings, a risk register and funding-gate approvals. IRR, NPV and payback recalculate live, all in a single HTML file with no backend.',
    topics: ['Supply Chain', 'Dashboard', 'Financial Modelling', 'Scenario Planning'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://drishti-silk-six.vercel.app',
    repo: 'https://github.com/TactualCoder24/drishti',
    featured: true,
  },
  {
    id: '09',
    name: 'Betaal',
    desc: 'First-person story game based on the Vikram–Betaal folk tales, in development with Unreal Engine 5. The first level so far has a forest path, a narrator who reacts when you stop or stray, and a 3D scroll for choosing levels.',
    topics: ['Game Dev', 'Folklore', 'In Development'],
    tech: ['Unreal Engine 5', 'C++'],
    repo: 'https://github.com/TactualCoder24/betaal',
    featured: false,
  },
  {
    id: '10',
    name: 'FitBot',
    desc: 'AI-powered Discord fitness coach with 200+ active monthly users. Personalises workout routines, nutrition tips, and progress tracking — reducing fitness query response time by 60% through intelligent automation and natural language understanding.',
    topics: ['AI', 'Automation', 'NLP'],
    tech: ['Python', 'Discord'],
    repo: 'https://github.com/TactualCoder24/Mentibot',
    featured: true,
  },
  {
    id: '11',
    name: 'VidvaSAI',
    desc: 'A stealth personal project currently in development — pushing the limits of what a 20-year-old solo builder can ship. Details TBA. Watch this space.',
    topics: ['Personal', 'Experimental', 'Stealth'],
    tech: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    live: 'https://vidvasai.vercel.app/',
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
              <div className="project-tech">
                <span className="project-tech-label">Built with</span>
                {proj.tech.join(' · ')}
              </div>
              <div className="project-footer">
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    aria-label={`${proj.name} live site`}
                  >
                    Live Site →
                  </a>
                )}
                {proj.repo && (
                  <a
                    href={proj.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    aria-label={`${proj.name} on GitHub`}
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
