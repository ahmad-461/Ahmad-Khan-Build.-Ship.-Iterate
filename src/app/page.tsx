"use client";

import { useEffect, useRef, useState } from "react";
import { featuredProjects, type Project } from "@/components/Projects";
import { caseStudies } from "@/components/CaseStudyModal";
import { Download, ExternalLink, Code2, Briefcase, Mail, Menu, X, ArrowUpRight } from "lucide-react";

type Filter = "All" | "AI-Powered" | "Full-Stack";
const skillGroups = [
  {title: "Web development", skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI / Flask"]},
  {title: "AI & intelligent systems", skills: ["Gemini API", "Prompt engineering", "AI integration"]},
  {title: "Analytics & data", skills: ["Python", "Pandas", "DuckDB", "Data visualization", "Data analysis"]},
  {title: "Databases", skills: ["Supabase", "PostgreSQL"]},
  {title: "Workflow & deployment", skills: ["Git", "GitHub", "Vercel", "REST APIs"]},
];

function MiniWindow({children, label}: {children: React.ReactNode; label: string}) {
  return <div className="mini-window"><div className="mini-top"><span className="window-lights"><i/><i/><i/></span><span>{label}</span><span className="mini-space"/></div>{children}</div>;
}

function ProjectVisual({project}: {project: Project}) {
  const index = featuredProjects.findIndex(p => p.name === project.name);
  const visual = [
    <MiniWindow key="analytics" label="InsightLoop"><div className="mini-dashboard"><div className="mini-metric"><small>Analytics overview</small><strong>Explore data</strong><span>Spreadsheet insights</span></div><div className="mini-chart">{[42,76,56,94,67,84,52,90].map((n,i)=><i style={{height:n+"%"}} key={i}/>)}</div><div className="mini-assistant"><span>✳</span> Ask your data a question</div></div></MiniWindow>,
    <MiniWindow key="ops" label="Freelance Ops"><div className="mini-ops"><b>Business, organized.</b><div className="mini-ops-grid">{["Invoices","Contracts","Expenses","Tools"].map((x,i)=><div key={x}><span>{["□","≡","＋","◇"][i]}</span><small>{x}</small></div>)}</div></div></MiniWindow>,
    <MiniWindow key="docs" label="DocSim Checker"><div className="mini-docs"><div className="paper-sheet"><b>Document A</b><i/><i/><i/><i/><i/></div><div className="doc-link">⇄</div><div className="paper-sheet"><b>Document B</b><i/><i/><i/><i/><i/></div><span className="doc-summary">Context-aware comparison</span></div></MiniWindow>,
    <MiniWindow key="rx" label="RxReader"><div className="mini-rx"><div className="rx-paper"><strong>Rx</strong><i/><i/><i/><span className="scan-line"/></div><div className="rx-result"><small>AI vision</small><strong>Read &amp; understand</strong><i/><i/><i/><span>Review output</span></div></div></MiniWindow>,
    <MiniWindow key="clario" label="Clario"><div className="mini-clario"><div className="legal-lines"><b>Original document</b><i/><i/><i/><i/><i/></div><div className="clario-result"><small>PLAIN LANGUAGE</small><b>Make it clear.</b><p>Key points and potential concerns</p><span>Review flagged clause</span></div></div></MiniWindow>,
    <MiniWindow key="noky" label="NOKY"><div className="mini-noky"><small>Type. Practice. Improve.</small><strong>start typing<span className="typing-caret">|</span></strong><div className="keyboard-grid">{Array.from({length:30},(_,i)=><span key={i} style={{opacity:0.3+(i%7)*0.1}}/>)}</div><div className="mini-progress"><span/></div></div></MiniWindow>,
    <MiniWindow key="quiz" label="Impossible Quiz"><div className="mini-quiz"><small>CHOOSE YOUR ANSWER</small><b>Ready for a challenge?</b><div className="quiz-answers">{["A","B","C","D"].map(x=><span key={x}>{x}<i/></span>)}</div><div className="quiz-ai">AI opponent · Adaptive difficulty</div></div></MiniWindow>,
    <MiniWindow key="hub" label="GTA 6 Hub"><div className="mini-hub"><div className="hub-orb"/><div className="hub-palm left"/><div className="hub-palm right"/><strong>GTA 6<span>HUB</span></strong><div className="hub-nav"><span>News</span><span>Guides</span><span>Countdown</span></div></div></MiniWindow>
  ][index];
  return <div className={`project-visual visual-${index}`} aria-label={`Illustrative concept for ${project.name}`} role="img"><div className="visual-icon"><project.categoryIcon className="visual-symbol"/></div>{visual}<span className="visual-caption">Illustrative preview</span></div>;
}

function CaseDialog({name, close}: {name: string | null; close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);
  const study = name ? caseStudies[name] : null;
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (name && !dlg.open) dlg.showModal();
    if (!name && dlg.open) dlg.close();
  }, [name]);
  return <dialog className="case-dialog" ref={ref} onCancel={close} onClose={close} onClick={e => { if(e.target === e.currentTarget) close(); }} aria-labelledby="case-title">
    {study && <article className="dialog-content"><header className="dialog-header"><div><p className="eyebrow">Project case study</p><h2 id="case-title">{study.projectName}</h2></div><button type="button" className="icon-button" onClick={close} aria-label="Close case study"><X size={22}/></button></header>
      <div className="dialog-scroll"><h3>The problem</h3><p>{study.problem}</p><h3>The solution</h3><p>{study.solution}</p><h3>Key architectural features</h3><ul>{study.keyFeatures.map(f => <li key={f}>{f}</li>)}</ul><h3>Technologies</h3><div className="tags">{study.technologies.map(t=><span key={t}>{t}</span>)}</div><h3>Design outcome</h3><p>{study.outcome}</p></div>
      <footer className="dialog-footer"><button className="button button-dark" onClick={close}>Close case study</button></footer></article>}
  </dialog>;
}

export default function Home() {
  const [filter,setFilter] = useState<Filter>("All");
  const [activeCase,setActiveCase] = useState<string|null>(null);
  const [menu,setMenu] = useState(false);
  const displayed = featuredProjects.filter(p=>filter==="All" || (filter==="AI-Powered" ? p.isAIPowered : p.isFullStack));
  return <div className="portfolio">
    <a className="skip-link" href="#projects">Skip to selected work</a>
    <header className="site-header"><div className="shell header-inner">
      <a href="#home" className="wordmark" aria-label="Ahmad Khan home"><span className="logo-mark">ak<span>.</span></span><span className="wordmark-name">Ahmad Khan</span></a>
      <button type="button" aria-label={menu?"Close menu":"Open menu"} className="mobile-menu icon-button" aria-expanded={menu} aria-controls="main-nav" onClick={()=>setMenu(!menu)}>{menu?<X size={23}/>:<Menu size={23}/>}</button>
      <nav id="main-nav" className={menu?"main-nav open":"main-nav"} aria-label="Main navigation"><a href="#projects" onClick={()=>setMenu(false)}>Work</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#skills" onClick={()=>setMenu(false)}>Skills</a><a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let&apos;s talk <ArrowUpRight size={17}/></a></nav>
    </div></header>
    <main id="home">
      <section className="hero shell">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="availability-dot"/> CS student &amp; full-stack developer</p>
          <h1>Muhammad<br/>Ahmad Khan<span className="hero-period">.</span></h1>
          <p className="hero-description">I build AI-powered products and thoughtful web applications that make complex things easier.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={19}/></a><a className="button button-outline" href="/Muhammad_Ahmad_Khan_CV.pdf" download><Download size={18}/> Download CV</a></div>
          <div className="hero-social"><a href="https://github.com/ahmad-461" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 size={19}/> GitHub</a><a href="https://www.linkedin.com/in/ahmad-khan-77441833a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Briefcase size={19}/> LinkedIn</a><a href="#contact"><Mail size={19}/> Contact</a></div>
        </div>
        <div className="hero-art" aria-label="Build. Ship. Iterate. Developer portfolio">
          <div className="art-grid"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-ring ring-c"/>
          <div className="art-top"><span className="art-mark">ak.</span><span>Developer portfolio</span></div>
          <div className="art-word"><span>Build.</span><span>Ship.</span><span>Iterate.</span></div>
          <div className="art-bottom"><span>Software &amp; AI</span><span>Multan, Pakistan</span></div>
          <div className="art-orb"><span>✳</span></div>
        </div>
      </section>
      <section className="stat-band" aria-label="Portfolio at a glance"><div className="shell stats">
        <div><strong>{featuredProjects.length}</strong><span>Featured projects</span></div><div><strong>{featuredProjects.filter(p=>p.isAIPowered).length}</strong><span>AI-powered projects</span></div><div><strong>{featuredProjects.filter(p=>p.isFullStack).length}</strong><span>Full-stack projects</span></div><div className="stat-education"><span>Education</span><b>BS Computer Science<br/>MNSUAM, Multan</b></div>
      </div></section>
      <section id="projects" className="shell work-section">
        <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Ideas made real<span className="blue">.</span></h2></div><p>Eight original applications exploring AI, analytics, productivity and interactive experiences.</p></div>
        <div className="work-controls"><div className="filters" aria-label="Filter projects">{(["All","AI-Powered","Full-Stack"] as Filter[]).map(x=><button type="button" key={x} aria-pressed={filter===x} className={filter===x?"selected":""} onClick={()=>setFilter(x)}>{x}</button>)}</div><span className="project-count" aria-live="polite">{displayed.length} {displayed.length===1?"project":"projects"}</span></div>
        <div className="project-grid">
          {displayed.map(project=><article className="project-card" key={project.name}>
            <ProjectVisual project={project}/>
            <div className="project-body"><div className="project-category"><span>{project.category}</span><span className="project-status">{project.statusBadge==="AI Powered"?"AI powered":project.statusBadge}</span></div>
            <h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.techTags.map(t=><span key={t}>{t}</span>)}</div>
            <div className="project-actions"><a className="project-demo" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={16}/></a>{caseStudies[project.name]&&<button className="case-button" type="button" onClick={()=>setActiveCase(project.name)}>Case study <ArrowUpRight size={16}/></button>}{project.sourceUrl!=="#"&&<a className="case-button" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">Source</a>}</div></div>
          </article>)}
        </div>
      </section>
      <section id="about" className="about-band"><div className="shell about-grid">
        <div className="about-visual"><div className="about-initials">AK<span>.</span></div><div className="about-label"><span>Based in Pakistan</span><span>Learning by building.</span></div></div>
        <div className="about-copy"><p className="eyebrow">About me</p><h2>Curious about technology.<br/>Focused on building<span className="blue">.</span></h2><p className="about-lead">I&apos;m a BS Computer Science student at MNS University of Agriculture, Multan, interested in full-stack development, AI integration, and practical software solutions.</p><p>I use AI-assisted development workflows, including Jules by Google Labs, while focusing on product architecture, prompt design, interface decisions, testing, and continuous improvement. My portfolio explores freelancer productivity, document processing, data analytics and interactive experiences.</p><a className="button button-outline" href="#contact">Get in touch <ArrowUpRight size={18}/></a></div>
      </div></section>
      <section id="skills" className="shell skills-section"><div className="section-heading"><div><p className="eyebrow">Technical toolkit</p><h2>What I work with<span className="blue">.</span></h2></div><p>Technologies used or explored in the projects in this portfolio.</p></div><div className="skills-grid">{skillGroups.map(g=><article className="skill-card" key={g.title}><h3>{g.title}</h3><div className="tags">{g.skills.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>
      <section id="contact" className="contact-band"><div className="shell contact-grid">
        <div><p className="eyebrow">Available for internships &amp; collaborations</p><h2>Let&apos;s build<br/>something useful<span>.</span></h2><p>Have an opportunity, a project or an idea you&apos;d like to discuss? I&apos;d love to hear from you.</p><a className="button button-white" href="mailto:ahmad.khan8747763@gmail.com">Email me <ArrowUpRight size={18}/></a></div>
        <div className="contact-links"><a href="mailto:ahmad.khan8747763@gmail.com"><Mail size={21}/><div><small>Email</small><strong>ahmad.khan8747763@gmail.com</strong></div><ArrowUpRight size={19}/></a><a href="tel:+923198747763"><span className="phone-icon">☎</span><div><small>Phone</small><strong>+92 319 8747763</strong></div><ArrowUpRight size={19}/></a><a href="https://github.com/ahmad-461" target="_blank" rel="noopener noreferrer"><Code2 size={21}/><div><small>GitHub</small><strong>ahmad-461</strong></div><ArrowUpRight size={19}/></a><a href="https://www.linkedin.com/in/ahmad-khan-77441833a" target="_blank" rel="noopener noreferrer"><Briefcase size={21}/><div><small>LinkedIn</small><strong>Ahmad Khan</strong></div><ArrowUpRight size={19}/></a></div>
      </div></section>
    </main>
    <footer className="site-footer shell"><span>© 2026 Muhammad Ahmad Khan</span><span>Build. Ship. Iterate.</span><a href="#home">Back to top ↑</a></footer>
    <CaseDialog name={activeCase} close={()=>setActiveCase(null)}/>
  </div>;
}
