import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Code2, Layers3, Mail, Menu, Sparkles, X } from 'lucide-react';
import './App.css';
import './Langston.css';

const PROJECT_URL = 'https://unfadeverse.daexelabs.com';
const routes = ['/', '/projects', '/about', '/mission', '/contact'];
const labels = ['Home', 'Projects', 'About', 'Mission', 'Contact'];

function useRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  function navigate(next) {
    if (next === path) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    window.history.pushState({}, '', next);
    setPath(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  return [path, navigate];
}

function InternalLink({ to, navigate, children, className = '', onClick }) {
  return <a className={className} href={to} onClick={(event) => { if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return; event.preventDefault(); navigate(to); onClick?.(); }}>{children}</a>;
}

function Eyebrow({ children, index }) {
  return <p className="eyebrow"><span>{index}</span><i />{children}</p>;
}

function ProjectArtwork() {
  return <div className="project-art" aria-label="UNFADEVERSE celestial-inspired preview artwork" role="img">
    <div className="art-grid" /><div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><div className="art-orbit orbit-c" />
    <span className="art-star star-a">✦</span><span className="art-star star-b">✧</span><span className="art-star star-c">✦</span>
    <div className="art-core"><span className="art-sun">✦</span><strong>UNFADEVERSE</strong><small>EVERY CREATOR DESERVES TO BE SEEN</small></div>
    <span className="art-code">DA.EXE / PROJECT 001</span>
  </div>;
}

function ProjectPreview({ navigate, detailed = false }) {
  return <motion.article className={`project-card ${detailed ? 'project-card-detail' : ''}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
    <div className="project-info">
      <span className="small-kicker">001 / FEATURED PROJECT <span className="live-pill">● LIVE</span></span>
      <div className="project-info-body"><div className="project-glyph"><Sparkles size={27} /></div><span className="cyan-label">CREATOR DISCOVERY PLATFORM</span><h3>UNFADE<span>VERSE</span></h3>
        <p>Helping emerging streamers get discovered, connect with real people, and build a community beyond the algorithm.</p>
        <div className="tag-row"><span>Discovery</span><span>Creator community</span><span>Web platform</span></div>
      </div>
      <div className="project-actions">{!detailed && <InternalLink navigate={navigate} to="/projects" className="inline-action">Project details <ArrowRight size={18}/></InternalLink>}<a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" className="inline-action accent-action">Visit platform <ArrowUpRight size={18}/></a></div>
    </div>
    <ProjectArtwork />
  </motion.article>;
}

function LangstonArtwork() {
  const metrics = ['Revenue overview', 'Daily performance', 'Field sales', 'Capacity'];
  return <div className="langston-art" role="img" aria-label="Illustrative Langston Command Center dashboard using sample labels and no company or customer data">
    <div className="langston-side"><span className="langston-mark">L<span>▪</span></span><small>LANGSTON<br/>COMMAND CENTER</small><div className="langston-nav"><span className="selected">▦ &nbsp; Command</span><span>▤ &nbsp; Display</span><span>▦ &nbsp; Board</span><span>◫ &nbsp; Revenue</span><span>◎ &nbsp; Opportunities</span></div></div>
    <div className="langston-screen"><div className="langston-toolbar">FIELD OPERATIONS <span>› &nbsp; Command</span></div><p>THE FIELD. IN FOCUS.</p><h4>Your operation, at a glance.</h4><div className="langston-metrics">{metrics.map((metric) => <div key={metric}><small>{metric}</small><strong>—</strong><span>Sample dashboard</span></div>)}</div><div className="langston-panels"><div><b>Performance overview</b><i/><i/><i/></div><div><b>Operational insights</b><i/><i/><i/></div></div><span className="sample-indicator">ILLUSTRATIVE PREVIEW · NO LIVE DATA</span></div>
  </div>;
}

function LangstonPreview({ detailed = false }) {
  return <motion.article className={`project-card langston-card ${detailed ? 'project-card-detail' : ''}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
    <div className="project-info"><span className="small-kicker">002 / ENTERPRISE PROJECT <span className="private-pill">INTERNAL SYSTEM</span></span><div className="project-info-body"><div className="project-glyph langston-glyph"><Layers3 size={27}/></div><span className="cyan-label">OPERATIONS INTELLIGENCE · FIELD MANAGEMENT</span><h3>LANGSTON<span>OPS</span></h3><p>An internal command center built for Alamo Water Softeners to bring operational visibility, field capacity, revenue reporting, opportunities, and team execution into clearer focus.</p><div className="tag-row"><span>Operations</span><span>Dashboards</span><span>Field intelligence</span></div></div><div className="project-actions"><span className="project-restricted">PRIVATE · NOT PUBLICLY ACCESSIBLE</span></div></div>
    <LangstonArtwork />
  </motion.article>;
}

function Home({ navigate }) {
  return <>
    <section className="hero page-width"><motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}><div className="status-line"><span className="status-dot" /> INDEPENDENT DIGITAL STUDIO <span className="muted-slash">/</span> DA.EXE LABS</div><h1>Make the<br /><span>imagined</span> real.</h1><p>We turn bold ideas into digital experiences, intelligent systems, and products that serve a purpose.</p><div className="hero-buttons"><InternalLink to="/projects" navigate={navigate} className="primary-action">Explore our work <ArrowUpRight size={19}/></InternalLink><InternalLink to="/about" navigate={navigate} className="secondary-action">Meet DA.EXE <ArrowRight size={18}/></InternalLink></div></motion.div>
      <motion.div className="hero-graphic" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} aria-hidden="true"><div className="hero-orbit hero-orbit-outer"/><div className="hero-orbit hero-orbit-middle"/><div className="hero-orbit hero-orbit-inner"/><div className="hero-emblem"><img src="/daexe-icon.png" alt="" /></div><span className="hero-coordinate">DREAM / DESIGN / DEPLOY</span></motion.div>
    </section>
    <section className="home-work page-width"><Eyebrow index="01">SELECTED WORK</Eyebrow><div className="section-head"><h2>Ideas in <span>motion.</span></h2><InternalLink to="/projects" navigate={navigate} className="section-link">All projects <ArrowUpRight size={19}/></InternalLink></div><div className="project-stack"><ProjectPreview navigate={navigate} /><LangstonPreview /></div></section>
    <section className="home-statement page-width"><Eyebrow index="02">OUR APPROACH</Eyebrow><h2>From possibility<br />to <span>something real.</span></h2><InternalLink to="/mission" navigate={navigate} className="inline-action">Our mission <ArrowUpRight size={19}/></InternalLink></section>
  </>;
}

function Projects({ navigate }) {
  return <section className="inner-page page-width"><Eyebrow index="01">THE PORTFOLIO</Eyebrow><h1>Selected <span>projects.</span></h1><p className="page-intro">A growing collection of products we believe in. Each project begins with a real problem, a new possibility, and the commitment to build something useful.</p><ProjectPreview navigate={navigate} detailed />
    <div className="project-story"><div><span className="cyan-label">THE IDEA</span><h2>Better discovery.<br />Real connection.</h2></div><div><p>For too many emerging streamers, being talented or consistent isn't enough to get noticed. UNFADEVERSE was created to open another path—a place where discovery is about people and participation, not just popularity.</p><p>The platform brings creator profiles, discovery, community interaction, and ways to stay connected into one experience. It's built around giving smaller creators a fairer opportunity to grow.</p><a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" className="inline-action accent-action">Explore UNFADEVERSE <ArrowUpRight size={19}/></a></div></div>
    <div className="features"><div><Compass size={24}/><h3>Discover</h3><p>Find emerging creators and new communities worth exploring.</p></div><div><Sparkles size={24}/><h3>Connect</h3><p>Go beyond passive viewing with creator-led community interaction.</p></div><div><Layers3 size={24}/><h3>Keep growing</h3><p>Help relationships and discovery continue beyond a live stream.</p></div></div>
    <div className="langston-section"><LangstonPreview detailed /><div className="project-story"><div><span className="cyan-label">THE OPERATIONAL CHALLENGE</span><h2>One command center.<br/>Clearer decisions.</h2></div><div><p>Field operations depend on fast, reliable answers: where revenue stands, how installation capacity is shaping up, what opportunities need follow-up, and which work needs attention.</p><p>Langston brings reporting and operational signals into an internal command-center experience for Alamo Water Softeners. Its connected systems support authorized operational insights, field coordination, and leadership visibility while keeping customer and company information within private workflows.</p><p className="private-note">This is a representative portfolio preview. No customer records, employee identities, job numbers, or real business figures are shown.</p></div></div><div className="features"><div><Layers3 size={24}/><h3>Operational visibility</h3><p>Consolidated field performance and revenue views.</p></div><div><Compass size={24}/><h3>Capacity & opportunities</h3><p>Install planning, open estimates, and follow-up workflows.</p></div><div><Sparkles size={24}/><h3>Connected intelligence</h3><p>Authorized reporting and team-focused insights from internal systems.</p></div></div></div>
  </section>;
}

function About({ navigate }) {
  return <section className="inner-page page-width editorial-page"><Eyebrow index="02">THE STUDIO</Eyebrow><h1>Built for <span>execution.</span></h1><div className="editorial-grid"><div className="editorial-mark"><img src="/daexe-icon.png" alt="DA.EXE studio emblem" /></div><div><h2>We believe the gap between an idea and reality is where the real work begins.</h2><p>DA.EXE is an independent digital studio focused on thoughtful products, practical systems, and new ways for people to connect. We bring creativity and engineering together to make ambitious ideas useful in the real world.</p><p>Our growing portfolio spans creator-facing platforms like UNFADEVERSE and private operational tools like Langston Command Center.</p><InternalLink to="/projects" navigate={navigate} className="inline-action accent-action">See our work <ArrowUpRight size={19}/></InternalLink></div></div><div className="value-strip"><div><Code2 size={24}/><span>WEB EXPERIENCES</span></div><div><Layers3 size={24}/><span>INTELLIGENT SYSTEMS</span></div><div><Compass size={24}/><span>PRODUCT THINKING</span></div></div></section>;
}

function Mission({ navigate }) {
  return <section className="inner-page page-width editorial-page"><Eyebrow index="03">WHAT DRIVES US</Eyebrow><h1>Dream. Design.<br /><span>Deploy.</span></h1><div className="mission-layout"><div className="mission-quote">“Create without being controlled by the creation.”</div><div><h2>Ideas should become possibilities people can actually use.</h2><p>Our mission is to close the distance between imagination and execution. We identify overlooked problems, build with intention, and keep improving until the work makes a difference.</p><p>That means simple experiences, meaningful functionality, and technology designed around the people it serves.</p><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Start a conversation <ArrowUpRight size={19}/></InternalLink></div></div></section>;
}

function Contact() {
  return <section className="inner-page page-width contact-page"><Eyebrow index="04">LET'S TALK</Eyebrow><h1>Have an idea?<br /><span>Let's build it.</span></h1><p className="page-intro">Interested in collaborating, talking through a product idea, or learning more about DA.EXE? We'd love to hear from you.</p><a className="contact-email" href="mailto:hello@daexelabs.com"><Mail size={25}/><span>hello@daexelabs.com</span><ArrowUpRight size={26}/></a><p className="contact-note">Your email app will open so you can send your message directly.</p></section>;
}

function App() {
  const [path, navigate] = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = routes.includes(path) ? path : '/404';
  useEffect(() => { document.title = `${labels[routes.indexOf(current)] || 'Page not found'} | DA.EXE`; }, [current]);
  const nav = routes.map((route, index) => <InternalLink key={route} to={route} navigate={navigate} onClick={() => setMenuOpen(false)} className={`nav-link ${current === route ? 'active' : ''}`}>{labels[index]}</InternalLink>);
  return <main className="site-shell"><header className="site-header page-width"><InternalLink to="/" navigate={navigate} className="brand"><img src="/daexe-icon.png" alt="" /><span>DA<span className="accent-dot">.</span>EXE</span></InternalLink><nav className="desktop-nav" aria-label="Main navigation">{nav}</nav><InternalLink to="/contact" navigate={navigate} className="header-cta">LET'S CONNECT <ArrowUpRight size={17}/></InternalLink><button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{nav}</nav>}
    <div className="site-content" key={current}>{current === '/' ? <Home navigate={navigate}/> : current === '/projects' ? <Projects navigate={navigate}/> : current === '/about' ? <About navigate={navigate}/> : current === '/mission' ? <Mission navigate={navigate}/> : current === '/contact' ? <Contact/> : <section className="inner-page page-width"><h1>Page not found.</h1><InternalLink to="/" navigate={navigate} className="inline-action">Back to home <ArrowRight size={18}/></InternalLink></section>}</div>
    <footer className="site-footer page-width"><InternalLink to="/" navigate={navigate} className="footer-brand">DA<span>.</span>EXE</InternalLink><span>IDEAS MADE EXECUTABLE.</span><a href="https://github.com/DAEXELabs" target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={15}/></a></footer>
  </main>;
}

export default App;
