import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import { ArrowUpRight, Github, Linkedin, Mail, Download, Code2, Cloud, Database, Layers3, Menu, X, CheckCircle2, ExternalLink, BriefcaseBusiness, GraduationCap, Award } from 'lucide-react';

const GITHUB = 'https://github.com/umeshlade';
const LINKEDIN = 'https://www.linkedin.com/in/umesh-lade/';
const EMAIL = 'umeshlade87@gmail.com';
const projects = [
  { name: '.NET Azure Messaging', repo: '.NET-Azure-bus-Event-Grid-and-Hub', category: 'Azure integration', description: 'A focused .NET learning project exploring Azure messaging and event-driven integration patterns across Azure Service Bus, Event Grid and Event Hubs.', stack: ['C#', '.NET', 'Azure Service Bus', 'Event Grid', 'Event Hubs'], icon: Cloud },
  { name: '.NET Ocelot API Gateway', repo: '.NET-Ocelot', category: 'Microservices', description: 'Explores API gateway concepts with Ocelot in a .NET environment, a useful building block for routing and composing distributed services.', stack: ['C#', '.NET', 'Ocelot', 'API Gateway'], icon: Layers3 },
  { name: '.NET gRPC', repo: '.NET-gRPC', category: 'Service communication', description: 'A .NET project demonstrating gRPC-based service communication and strongly typed contracts for distributed applications.', stack: ['C#', '.NET', 'gRPC', 'Protobuf'], icon: Code2 },
  { name: '.NET Redis', repo: '.NET-Redis', category: 'Caching', description: 'A practical .NET integration project focused on Redis caching concepts for improving application responsiveness and reducing repeated data access.', stack: ['C#', '.NET', 'Redis', 'Caching'], icon: Database },
  { name: 'Task Management Minimal API', repo: 'TaskManagementMinimalApi', category: 'Backend API', description: 'A task-management API built with ASP.NET Core Minimal APIs, showcasing a lightweight approach to HTTP endpoint development.', stack: ['C#', 'ASP.NET Core', 'Minimal API', 'REST'], icon: Code2 },
  { name: '.NET AI + MCP', repo: '.Net_AI_MCP', category: 'AI integration', description: 'A .NET exploration of AI and Model Context Protocol concepts, demonstrating continued learning in modern application integration.', stack: ['C#', '.NET', 'AI', 'MCP'], icon: Layers3 },
  { name: 'GraphQL', repo: 'GraphQL', category: 'API development', description: 'A public C# repository exploring GraphQL API development and flexible data querying.', stack: ['C#', 'GraphQL', 'API'], icon: Code2 },
  { name: '.NET Aspire', repo: '.NETAspireProject', category: 'Cloud-native', description: 'A .NET Aspire project exploring the developer experience for building and orchestrating cloud-native applications.', stack: ['C#', '.NET', 'Aspire'], icon: Cloud },
  { name: 'React + AKS Demo', repo: 'reactjsaksdemo', category: 'Frontend & cloud', description: 'A React demonstration repository connected to an Azure Kubernetes Service learning workflow.', stack: ['React', 'JavaScript', 'Azure Kubernetes Service'], icon: Layers3 },
  { name: 'Azure Blob Audio', repo: 'PlayAudioFromAzureBlobStorage', category: 'Azure storage', description: 'A project exploring how audio content stored in Azure Blob Storage can be accessed and played by an application.', stack: ['Azure Blob Storage', 'C#'], icon: Cloud }
];
const skills = [
  ['Backend', 'C#', 'ASP.NET Core', '.NET Web API', 'Entity Framework Core', 'Minimal APIs', 'GraphQL', 'gRPC'],
  ['Frontend', 'React', 'JavaScript', 'Vite', 'Bootstrap', 'Angular'],
  ['Cloud & architecture', 'Microsoft Azure', 'Azure Service Bus', 'Event Grid', 'Event Hubs', 'Redis', 'Ocelot', '.NET Aspire', 'Docker'],
  ['Data', 'SQL Server', 'Entity Framework', 'SSIS', 'Python']
];
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [filter, setFilter] = React.useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const visibleProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return <>
    <nav className="navbar navbar-expand-lg fixed-top portfolio-nav">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home">UL<span>.</span></a>
        <button className="navbar-toggler" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {['About','Skills','Projects','Experience','Contact'].map(item => <li className="nav-item" key={item}><a className="nav-link" href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a></li>)}
            <li className="nav-item"><a className="btn btn-primary btn-sm px-3" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a></li>
          </ul>
        </div>
      </div>
    </nav>

    <main>
      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100 py-5">
            <div className="col-lg-8">
              <div className="eyebrow"><span className="status-dot"/> OPEN TO SELECT FREELANCE PROJECTS</div>
              <h1 className="hero-title">Building reliable software for <span>real-world problems.</span></h1>
              <p className="hero-copy">I'm Umesh Lade, an Associate Manager – Software Engineering with 13+ years of experience building and delivering enterprise applications across banking, manufacturing and IT services.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a className="btn btn-primary btn-lg" href="#projects">Explore my work <ArrowUpRight size={18}/></a>
                <a className="btn btn-outline-secondary btn-lg" href="/Umesh_Lade_Resume.docx" download>Download resume <Download size={17}/></a>
                <a className="btn btn-outline-secondary btn-lg" href="#contact">Let's connect <Mail size={17}/></a>
              </div>
              <div className="hero-meta mt-5"><div><strong>13+</strong><span>Years in IT</span></div><div><strong>.NET</strong><span>Core expertise</span></div><div><strong>Azure</strong><span>Cloud & integration</span></div></div>
            </div>
            <div className="col-lg-4 d-none d-lg-block"><div className="hero-card"><div className="code-window"><div className="window-dots"><i/><i/><i/></div><pre><span className="code-muted">// Building dependable systems</span>{'\n'}<span className="code-purple">public class</span> <span className="code-yellow">Developer</span>{'\n'}{'{'}{'\n'}  <span className="code-purple">public string</span> Focus =&gt; <span className="code-green">".NET + Azure"</span>;{'\n'}  <span className="code-purple">public string</span> UI =&gt; <span className="code-green">"React"</span>;{'\n'}  <span className="code-purple">public int</span> Experience =&gt; <span className="code-orange">13</span>;{'\n'}{'}'}</pre></div><div className="floating-chip chip-one"><Cloud size={16}/> Azure</div><div className="floating-chip chip-two"><Code2 size={16}/> Full-stack</div></div></div>
          </div>
        </div>
      </section>

      <section id="about" className="section-pad bg-white"><div className="container"><div className="section-kicker">ABOUT ME</div><div className="row g-5"><div className="col-lg-5"><h2 className="section-title">Engineering with a <span>practical mindset.</span></h2></div><div className="col-lg-7"><p className="lead-copy">I am an Associate Manager – Software Engineering with hands-on experience across the application lifecycle, from requirement analysis and solution design to development, delivery and production support.</p><p className="body-copy">At Accenture, I lead a team of 8 developers and manage delivery for banking applications built with .NET Core and ReactJS. I work closely with clients on requirements, estimates, solution validation and delivery timelines.</p><p className="body-copy">My background spans banking, manufacturing, oil and gas, public safety and IT supply chain domains, with strengths in C#, .NET Core, ReactJS, SQL Server, SSIS and Azure.</p><div className="about-points"><span><CheckCircle2/> Enterprise application development</span><span><CheckCircle2/> API design & integration</span><span><CheckCircle2/> Frontend and backend delivery</span><span><CheckCircle2/> Azure and distributed systems</span></div></div></div></div></section>

      <section id="skills" className="section-pad skills-section"><div className="container"><div className="section-kicker">TECHNICAL EXPERTISE</div><h2 className="section-title mb-5">Tools I use to <span>build and deliver.</span></h2><div className="row g-4">{skills.map(([group,...items]) => <div className="col-md-6 col-lg-3" key={group}><div className="skill-card h-100"><h3>{group}</h3><div className="d-flex flex-wrap gap-2">{items.map(item => <span className="skill-pill" key={item}>{item}</span>)}</div></div></div>)}</div></div></section>

      <section id="projects" className="section-pad bg-white"><div className="container"><div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"><div><div className="section-kicker">SELECTED GITHUB WORK</div><h2 className="section-title mb-0">Projects & <span>experiments.</span></h2></div><a className="text-link" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noreferrer">View all repositories <ArrowUpRight size={16}/></a></div><p className="body-copy project-intro">A selection of public repositories covering .NET, Azure, APIs, distributed systems and frontend development. Open each repository for source code and implementation details.</p>
      <div className="filter-row">{categories.map(c => <button key={c} className={`filter-btn ${filter===c?'active':''}`} onClick={()=>setFilter(c)}>{c}</button>)}</div>
      <div className="row g-4">{visibleProjects.map((p) => {const Icon=p.icon; return <div className="col-md-6 col-lg-4" key={p.repo}><article className="project-card h-100"><div className="project-top"><div className="project-icon"><Icon size={21}/></div><span className="project-category">{p.category}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><a className="project-link" href={`${GITHUB}/${encodeURIComponent(p.repo)}`} target="_blank" rel="noreferrer">View on GitHub <ExternalLink size={15}/></a></article></div>})}</div>
      <div className="alert-note mt-4"><strong>Portfolio note:</strong> Project summaries are drafted from repository names and your supplied list. Verify each description against its README and code before publishing.</div>
      </div></section>

      <section id="experience" className="section-pad experience-section"><div className="container"><div className="section-kicker">EXPERIENCE</div><div className="row g-5"><div className="col-lg-5"><h2 className="section-title">Experience shaped by <span>enterprise delivery.</span></h2><p className="body-copy">13+ years of experience across enterprise application development and maintenance, with progression from Software Engineer to Associate Manager.</p></div><div className="col-lg-7"><div className="timeline">
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Associate Manager – Software Engineering</h3><p className="timeline-sub">Accenture Solutions Pvt. Ltd. · Dec 2022 – Present<br/>Progression: Software Engineer (2019) → Senior Software Engineer → Team Lead (Jun 2021) → Associate Manager (Dec 2022)</p><p className="body-copy">Lead development and maintenance of banking applications for a Finnish bank client, manage and mentor a team of 8 developers, conduct code reviews, coordinate client discussions, estimate effort and drive sprint delivery.</p><ul className="experience-highlights"><li><strong>OAL Corporate Lending – Morenizae:</strong> Modernised an ASP Classic application into a ReactJS frontend with GitHub Copilot support and a .NET Core Web API backend, using DB2 for data access.</li><li><strong>Cloud migration:</strong> Migrated a classic ASP application from on-premises servers to an Azure VM. Implemented Azure Entra ID single sign-on, removing the MPOLUX third-party authentication dependency; secured Web API keys and connection strings with Azure Key Vault; and replaced the mainframe proxy layer with REST APIs.</li><li><strong>PLI integration:</strong> Integrated the PLI system with the Vero/PCR portal using SSIS ETL, enabling credit and unsecured-loan payment and status updates for running and lump-sum accounts.</li></ul></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Senior Software Engineer</h3><p className="timeline-sub">KPIT Technologies · Jul 2016 – Feb 2019</p><p className="body-copy">Delivered features for MyAdvisor (Drilling Tool Record System) and WPTS (Performance Tracking System) in the oil and gas domain, working in Agile sprints and collaborating with onsite leads.</p></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Software Engineer</h3><p className="timeline-sub">IT Trailblazers · Feb 2014 – Jun 2016 · Deputed to Saint-Gobain India</p><p className="body-copy">Worked on K2, an in-house global reporting application for manufacturing plants. Analysed requirements, implemented features, created unit tests and developed SSIS/SQL jobs for monthly reports.</p></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Software Engineer</h3><p className="timeline-sub">PMAM IT Services Pvt. Ltd. · Jul 2013 – Feb 2014</p><p className="body-copy">Enhanced a web-based False Alarm Management System covering billing, permits and refunds; developed administration modules and Crystal Reports.</p></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Software Engineer</h3><p className="timeline-sub">Randstad India · Aug 2012 – Jul 2013 · Deputed to Ingram Micro</p><p className="body-copy">Automated invoice processing using VB.NET and SQL Server, developed PDF splitting utilities and migrated SSIS packages across servers.</p></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><h3>Education & Certification</h3><p className="timeline-sub">PG Diploma in Advanced Computing (DAC), C-DAC Mumbai · 2012<br/>B.E. Electronics, D.Y. Patil College of Engineering and Technology · 2010<br/>Microsoft Azure Fundamentals (AZ-900) · 2021<br/>Awards: ACE Q2 FY20 (Accenture); Delighted Customer (KPIT, Feb 2017 and Oct 2018); Valued Contributor (Sep 2015)</p></div></div>
        </div></div></div></div></section>

      <section id="contact" className="section-pad contact-section"><div className="container"><div className="contact-panel"><div className="section-kicker text-light opacity-75">CONTACT</div><div className="row align-items-center g-4"><div className="col-lg-8"><h2>Have a project in mind?</h2><p>I'm interested in discussing remote freelance work involving .NET, React, Azure, APIs and enterprise application development.</p></div><div className="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end"><a className="btn btn-light" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a className="btn btn-outline-light" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a className="btn btn-outline-light" href={`mailto:${EMAIL}`}><Mail size={17}/> Email</a></div></div></div><div className="footer-row"><span>© {new Date().getFullYear()} Umesh Lade. Built with React.</span><span><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a> · <a href="#home">Back to top ↑</a></span></div></div></section>
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
