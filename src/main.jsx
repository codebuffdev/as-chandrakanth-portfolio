import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, MoveUpRight, Menu, X, Plus, Leaf, Hammer, Mountain } from 'lucide-react';
import './styles.css';

const projects = [
  {
    id: '01', title: 'Craft, in conversation', category: 'Craft', year: '2026',
    type: 'Craft · Material exploration · Product',
    image: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1600&q=88',
    description: 'An exploration of the relationship between hand, material and object. This project area is ready for the final story: the context, craft process, material decisions, iterations and finished outcome.',
    note: 'CRAFT / MATERIAL / MAKING'
  },
  {
    id: '02', title: 'Designing with less', category: 'Sustainable design', year: '2026',
    type: 'Sustainable design · Circular thinking · Product',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=88',
    description: 'A space for a sustainability-led design project. Bring forward the problem, lifecycle considerations, sourcing choices, repairability and the design response without reducing sustainability to an aesthetic.',
    note: 'RETHINK / REDUCE / REUSE'
  },
  {
    id: '03', title: 'Rooted forms', category: 'Material studies', year: '2025',
    type: 'Material studies · Context · Object',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=88',
    description: 'A material- and context-led direction grounded in earthy tones, tactile surfaces and rugged forms. Use this case study to tell the story of place, resources, making traditions and the character of the final object.',
    note: 'ROOTED / EARTHY / RUGGED'
  }
];

function ProjectCard({ project, index, onOpen }) {
  return <button className={`project-card ${index % 2 ? 'offset' : ''}`} onClick={() => onOpen(project)}>
    <div className="project-image">
      <img src={project.image} alt={`${project.title} — visual reference`} loading="lazy" />
      <span className="project-index">{project.id} / 03</span>
      <span className="project-note">{project.note}</span>
      <span className="project-open"><ArrowUpRight size={21}/></span>
    </div>
    <div className="project-meta">
      <div><h3>{project.title}</h3><p>{project.type}</p></div>
      <span className="project-year">{project.year}</span>
    </div>
  </button>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState('All');
  const filters = ['All', 'Craft', 'Sustainable design', 'Material studies'];
  const visible = active === 'All' ? projects : projects.filter(p => p.category === active);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = event => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={closeMenu}>AC<span>®</span></a>
      <span className="top-note">INDUSTRIAL DESIGNER / THINKER / MAKER</span>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#work" onClick={closeMenu}>Work <span>01</span></a>
        <a href="#about" onClick={closeMenu}>About <span>02</span></a>
        <a href="#approach" onClick={closeMenu}>Approach <span>03</span></a>
        <a href="#contact" onClick={closeMenu}>Contact <span>04</span></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
    </header>

    <main id="top">
      <section className="hero section-pad">
        <div className="hero-kicker"><span className="dot"/> DESIGNING WITH MATERIAL & MEANING <span className="hero-year">M.DES · IIT HYDERABAD</span></div>
        <div className="hero-stage">
          <h1>Objects with<br/><em>a sense of place.</em></h1>
          <div className="profile-photo" aria-label="Profile photograph of AS Chandrakanth">
            <img src="/images/profile.jpg" alt="AS Chandrakanth" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
            <span className="profile-fallback">AC</span>
            <span className="profile-caption">THE DESIGNER</span>
          </div>
        </div>
        <div className="hero-bottom">
          <p className="hero-intro">I’m <strong>AS Chandrakanth</strong> — an industrial designer exploring the meeting point of craft, material, people and the natural world.</p>
          <a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDownRight size={25}/></a>
          <div className="hero-location"><span>INDUSTRIAL DESIGN</span><br/>M.DES · IIT HYDERABAD</div>
        </div>
        <div className="hero-rule"><span>FORM FOLLOWS CONTEXT</span><span>01 — 03</span></div>
      </section>

      <section className="manifesto section-pad">
        <span className="eyebrow">A DESIGN POINT OF VIEW</span>
        <p>Less polish for its own sake.<br/>More <em>honest materials,</em> thoughtful making<br/>and objects that belong.</p>
        <div className="manifesto-mark">✳</div>
      </section>

      <section className="material-section section-pad" aria-label="Material-led design themes">
        <div className="material-heading"><span className="eyebrow">A MATERIAL-LED PRACTICE</span><span className="material-index">FORM / TEXTURE / ORIGIN</span></div>
        <div className="material-grid">
          <article className="material-tile material-tile-large"><img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1100&q=85" alt="Natural material and crafted object study" loading="lazy"/><span className="material-label">01 — HAND &amp; CRAFT</span></article>
          <article className="material-tile"><img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85" alt="Warm, natural interior material palette" loading="lazy"/><span className="material-label">02 — RESOURCE &amp; CARE</span></article>
          <article className="material-tile material-tile-low"><img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85" alt="Earthy textures and material forms" loading="lazy"/><span className="material-label">03 — PLACE &amp; MEMORY</span></article>
        </div>
        <p className="material-caption">A visual vocabulary in progress — guided by the character of materials, the intelligence of making and the context an object belongs to.</p>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div><span className="eyebrow">01 / SELECTED WORK</span><h2>Ideas shaped<br/><em>into objects.</em></h2></div>
          <p className="section-aside">A selection of explorations around craft, sustainable design and material-led thinking.</p>
        </div>
        <div className="filter-row" aria-label="Filter projects">{filters.map(f => <button key={f} onClick={() => setActive(f)} className={active === f ? 'filter active' : 'filter'}>{f}</button>)}</div>
        <div className="project-grid">{visible.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected}/>)}</div>
        <div className="work-foot"><span>SHOWING {String(visible.length).padStart(2, '0')} PROJECTS</span><span>PROCESS OVER PERFECTION <Plus size={13}/></span></div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="about-top"><span className="eyebrow">02 / THE DESIGNER</span><span className="about-stamp">MADE TO<br/>BE USED<br/><b>✳</b></span></div>
        <div className="about-grid">
          <h2>Grounded<br/>in making.<br/><em>Open to ideas.</em></h2>
          <div className="about-copy">
            <p className="about-lead">I’m AS Chandrakanth, an industrial designer pursuing a Master of Design at IIT Hyderabad.</p>
            <p>My interests sit around craft, sustainable design and the character of materials. I’m drawn to objects that feel considered and useful — where form, function, process and context work together.</p>
            <p>This portfolio is a growing record of questions, experiments and outcomes. It will evolve as projects are documented in greater detail.</p>
            <div className="education"><span className="eyebrow">EDUCATION</span><div><strong>Master of Design (M.Des)</strong><span>IIT Hyderabad</span><span>Industrial Design</span></div></div>
          </div>
        </div>
        <div className="about-bottom"><span>OBSERVE THE MATERIAL. RESPECT THE PROCESS.</span><span>✳</span></div>
      </section>

      <section className="approach-section section-pad" id="approach">
        <span className="eyebrow">03 / WHAT GUIDES THE WORK</span>
        <div className="approach-grid">
          <article className="approach-card"><span className="approach-icon"><Hammer size={21}/></span><span className="approach-number">01</span><h3>Craft &amp; making</h3><p>Learning from the intelligence of hands, tools, techniques and material traditions.</p></article>
          <article className="approach-card"><span className="approach-icon"><Leaf size={21}/></span><span className="approach-number">02</span><h3>Sustainable by intent</h3><p>Thinking through resources, longevity, repair, reuse and the full life of an object.</p></article>
          <article className="approach-card"><span className="approach-icon"><Mountain size={21}/></span><span className="approach-number">03</span><h3>Rooted in context</h3><p>Earthy, tactile and rugged sensibilities shaped by place, culture and the material itself.</p></article>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-kicker"><span className="dot"/> OPEN TO CONVERSATIONS & COLLABORATIONS</div>
        <h2>Let’s make<br/>something <em>lasting.</em></h2>
        <div className="contact-bottom">
          <div><span className="eyebrow">GET IN TOUCH</span><a className="email-link" href="mailto:your.email@example.com">your.email@example.com <ArrowUpRight size={18}/></a><span className="email-note">Replace with your preferred email address before publishing.</span></div>
          <div className="social-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <MoveUpRight size={13}/></a><a href="https://www.behance.net/" target="_blank" rel="noreferrer">BEHANCE <MoveUpRight size={13}/></a><a href="mailto:your.email@example.com">EMAIL <MoveUpRight size={13}/></a></div>
        </div>
      </section>
    </main>

    <footer className="footer section-pad"><a className="wordmark" href="#top">AC<span>®</span></a><span>AS CHANDRAKANTH · INDUSTRIAL DESIGN · © 2026</span><a href="#top">BACK TO TOP ↑</a></footer>

    {selected && <div className="case-backdrop" onClick={() => setSelected(null)}>
      <article className="case-study" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={event => event.stopPropagation()}>
        <div className="case-topbar"><span className="eyebrow">SELECTED WORK / {selected.id} OF 03</span><button className="case-close" onClick={() => setSelected(null)} aria-label="Close case study"><X size={19}/><span>CLOSE</span></button></div>
        <div className="case-hero">
          <div className="case-hero-copy"><span className="case-status"><i/> CASE STUDY IN PROGRESS</span><p className="eyebrow">{selected.category.toUpperCase()} · {selected.year}</p><h2 id="case-title">{selected.title}</h2><p>{selected.type}</p></div>
          <div className="case-hero-image"><img src={selected.image} alt="Temporary visual reference — replace with project photography"/><span>VISUAL REFERENCE — NOT PROJECT DOCUMENTATION</span></div>
        </div>
        <div className="case-body">
          <aside className="case-index"><span>IN THIS PROJECT</span><a href="#case-overview">01 / Overview</a><a href="#case-process">02 / Process</a><a href="#case-outcome">03 / Outcome</a><span className="case-index-note">A story shaped by<br/>research, material<br/>and making.</span></aside>
          <div className="case-main">
            <section className="case-section" id="case-overview"><span className="eyebrow">01 / THE STARTING POINT</span><h3>Every object begins<br/>with a <em>question.</em></h3><p className="case-intro">{selected.description}</p><div className="case-prompt"><span>PROJECT BRIEF</span><p>Add the real-world context, user or community, problem to solve, project constraints and the question that guided this work.</p></div></section>
            <section className="case-section" id="case-process"><span className="eyebrow">02 / THE MAKING</span><h3>Thinking through<br/><em>the process.</em></h3><div className="case-timeline">
              <div><span>01</span><section><h4>Observe &amp; research</h4><p>Document field observations, references, conversations, material research and early insights.</p></section></div>
              <div><span>02</span><section><h4>Explore &amp; experiment</h4><p>Add sketches, form studies, material tests, alternatives and the reasoning behind design decisions.</p></section></div>
              <div><span>03</span><section><h4>Prototype &amp; refine</h4><p>Show mock-ups, prototypes, testing, feedback and the iterations that moved the work forward.</p></section></div>
              <div><span>04</span><section><h4>Make &amp; evaluate</h4><p>Present the final object, making details, use context and what you learned from the outcome.</p></section></div>
            </div></section>
            <section className="case-section" id="case-outcome"><span className="eyebrow">03 / THE RESULT</span><h3>An outcome with<br/><em>intention.</em></h3><div className="case-outcome-grid"><div><span>FINAL OUTCOME</span><p>Add final product photographs, dimensions, materials, construction details and how the object is used.</p></div><div><span>REFLECTION</span><p>Explain what worked, what changed, what you would improve and the project's learnings or measured impact.</p></div></div></section>
            <div className="case-endnote"><span>THE STORY IS YOURS TO TELL.</span><span>AS CHANDRAKANTH / INDUSTRIAL DESIGN</span></div>
          </div>
        </div>
      </article>
    </div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
