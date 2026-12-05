import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Code2, Layers3, Mail, Menu, Sparkles, X, Globe2, Workflow, Wrench, MessageSquare, CheckCircle2 } from 'lucide-react';
import './App.css';
import './Langston.css';
import './LangstonReal.css';
import './Brand.css';
import './Services.css';

const PROJECT_URL = 'https://unfadeverse.daexelabs.com';
const routes = ['/', '/services', '/projects', '/about', '/mission', '/contact'];
const labels = ['Home', 'Services', 'Projects', 'About', 'Mission', 'Contact'];
const services = [
  { title: 'Website Development', price: '$750', icon: Globe2, description: 'Modern, responsive websites built to establish credibility and make it easy for customers to connect.', includes: ['Responsive design', 'Core pages and contact options', 'Launch and deployment setup'] },
  { title: 'Custom Web Applications', price: '$2,500', icon: Code2, description: 'Purpose-built digital tools, portals, and interactive applications designed around your idea.', includes: ['Requirements and user flows', 'Custom application interface', 'Testing and launch support'] },
  { title: 'Business Software & Dashboards', price: '$3,500', icon: Layers3, description: 'Operational command centers, reporting views, and internal systems that make work easier to manage.', includes: ['Workflow discovery', 'Tailored dashboards and tools', 'Data integration planning'] },
  { title: 'AI Integration & Automation', price: '$1,000', icon: Workflow, description: 'Practical automations and intelligent workflows that reduce repetitive work.', includes: ['Opportunity assessment', 'Custom workflow setup', 'Testing and handoff'] },
  { title: 'Debugging & Code Optimization', price: '$85/hr', icon: Wrench, description: 'Diagnose frustrating issues, improve performance, and get existing software back on track.', includes: ['Issue investigation', 'Targeted fixes', 'Clear findings and next steps'] },
  { title: 'Technical Consulting', price: '$75/hr', icon: MessageSquare, description: 'Get a clear technical direction before committing time and budget to a build.', includes: ['Architecture and feasibility', 'Technology recommendations', 'Actionable roadmap'] },
];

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
  return <div className="langston-real-preview"><a href="/langston-command-center.png" target="_blank" rel="noopener noreferrer" aria-label="View full-size Langston Command Center screenshot"><img src="/langston-command-center.png" alt="Real Langston Command Center dashboard showing November 30, 2026 aggregate revenue, field sales, targets, and operational navigation. No customer records are visible." loading="lazy" /></a><span>REAL PRODUCT SCREENSHOT · NOV 30, 2026 · CLICK TO ENLARGE</span></div>;
}

function LangstonPreview({ detailed = false }) {
  return <motion.article className={`project-card langston-card ${detailed ? 'project-card-detail' : ''}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
    <div className="project-info"><span className="small-kicker">002 / ENTERPRISE PROJECT <span className="private-pill">INTERNAL SYSTEM</span></span><div className="project-info-body"><div className="project-glyph langston-glyph"><Layers3 size={27}/></div><span className="cyan-label">OPERATIONS INTELLIGENCE · FIELD MANAGEMENT</span><h3>LANGSTON<span>OPS</span></h3><p>An internal command center built for Alamo Water Softeners to bring operational visibility, field capacity, revenue reporting, opportunities, and team execution into clearer focus.</p><div className="tag-row"><span>Operations</span><span>Dashboards</span><span>Field intelligence</span></div></div><div className="project-actions"><span className="project-restricted">PRIVATE · NOT PUBLICLY ACCESSIBLE</span></div></div>
    <LangstonArtwork />
  </motion.article>;
}

function Home({ navigate }) {
  return <>
    <section className="hero page-width"><motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}><div className="status-line"><span className="status-dot" /> DREAM ARCHITECT EXECUTABLE <span className="muted-slash">/</span> INDEPENDENT DIGITAL STUDIO</div><h1>Make the<br /><span>imagined</span> real.</h1><p className="hero-fullname">DREAM <span>ARCHITECT</span> EXECUTABLE</p><p>We turn bold ideas into digital experiences, intelligent systems, and products that serve a purpose.</p><div className="hero-buttons"><InternalLink to="/projects" navigate={navigate} className="primary-action">Explore our work <ArrowUpRight size={19}/></InternalLink><InternalLink to="/about" navigate={navigate} className="secondary-action">Meet DA.EXE <ArrowRight size={18}/></InternalLink></div></motion.div>
      <motion.div className="hero-graphic" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} aria-hidden="true"><div className="hero-orbit hero-orbit-outer"/><div className="hero-orbit hero-orbit-middle"/><div className="hero-orbit hero-orbit-inner"/><div className="hero-emblem"><img src="/daexe-icon.png" alt="" /></div><span className="hero-coordinate">DREAM / DESIGN / DEPLOY</span></motion.div>
    </section>
    <section className="home-services page-width"><Eyebrow index="01">DEVELOPMENT SERVICES</Eyebrow><div className="section-head"><h2>Built around <span>your vision.</span></h2><InternalLink to="/services" navigate={navigate} className="section-link">Explore services <ArrowUpRight size={19}/></InternalLink></div><p>From your first website to custom business systems, we make ambitious ideas practical, functional, and ready for the real world.</p><div className="home-service-tags"><span>Websites</span><span>Web applications</span><span>Business software</span><span>AI automation</span></div></section>
    <section className="home-services page-width" aria-labelledby="daexe-difference"><Eyebrow index="02">THE DA.EXE DIFFERENCE</Eyebrow><div className="section-head"><h2 id="daexe-difference">AI can generate code.<br/><span>We engineer solutions.</span></h2></div><p>Technology has made building easier. It hasn't eliminated the need for thoughtful design, technical judgment, reliable execution, and accountability.</p><div className="features" style={{gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 240px), 1fr))'}}>{[
[Compass,'Business-first thinking','Solutions designed around your goals, not just your prompts.'],
[CheckCircle2,'Responsible development','Security-conscious development, testing, reliability and maintainability.'],
[Workflow,'Reclaim your time','Focus on your business while we handle the agreed technical work.'],
[MessageSquare,'Human accountability','A development partner responsible for agreed deliverables.']
].map(([Icon,title,description])=><div key={title}><Icon size={24} aria-hidden="true"/><h3>{title}</h3><p>{description}</p></div>)}</div><div className="section-head"><h2 style={{fontSize:'clamp(22px, 3vw, 36px)'}}>AI-powered. <span>Human-directed.</span> Purpose-built.</h2><InternalLink to="/services" navigate={navigate} className="section-link">Explore services <ArrowUpRight size={19}/></InternalLink></div></section>
    <section className="home-work page-width"><Eyebrow index="03">SELECTED WORK</Eyebrow><div className="section-head"><h2>Ideas in <span>motion.</span></h2><InternalLink to="/projects" navigate={navigate} className="section-link">All projects <ArrowUpRight size={19}/></InternalLink></div><div className="project-stack"><ProjectPreview navigate={navigate} /><LangstonPreview /></div></section>
    <section className="home-statement page-width"><Eyebrow index="04">OUR APPROACH</Eyebrow><h2>From possibility<br />to <span>something real.</span></h2><InternalLink to="/mission" navigate={navigate} className="inline-action">Our mission <ArrowUpRight size={19}/></InternalLink></section>
  </>;
}

function Services({ navigate }) {
  return <section className="inner-page page-width services-page"><Eyebrow index="01">DEVELOPMENT SERVICES</Eyebrow><h1>Your vision.<br/><span>Engineered into reality.</span></h1><p className="page-intro">Premium-quality development with an accessible starting point. Whether you're launching a business, improving daily operations, or building something entirely new, DA.EXE helps turn the idea into working software.</p>
    <div className="services-heading"><div><span className="cyan-label">WHAT WE BUILD</span><h2>Solutions that move you forward.</h2></div><p>Transparent starting rates. Every project is scoped around your goals, complexity, and the work required to deliver it well.</p></div>
    <div className="services-grid">{services.map(({title,price,icon:Icon,description,includes}) => <article className="service-card" key={title}><div className="service-card-top"><div className="service-icon"><Icon size={26}/></div><span>STARTING AT <strong>{price}</strong></span></div><h3>{title}</h3><p>{description}</p><ul>{includes.map(item=><li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Discuss this service <ArrowUpRight size={17}/></InternalLink></article>)}</div>
    <div className="services-heading"><div><span className="cyan-label">FLEXIBLE HOURLY SERVICES</span><h2>Expert help, without a full project.</h2></div><p>Need a small update, technical advice or targeted development? Start with an hourly engagement. Larger builds are quoted separately.</p></div>
<div className="services-grid">{[
['Freelance development','$50/hr',['General web development and website edits — $50/hr','Custom application development — $75/hr','API integrations — $75/hr']],
['Technical consulting','$75/hr',['General technical consulting — $75/hr','Business software consulting — $100/hr','Advanced system architecture — $125/hr']],
['Specialized development','$85/hr',['Debugging and code repair — $85/hr','Complex troubleshooting — from $100/hr','AI integration and automation — $100/hr','Business software development — $100/hr']]
].map(([name,price,items])=><article className="service-card" key={name} style={{minHeight:0}}><div className="service-card-top"><div className="service-icon"><Code2 size={26}/></div><span>FROM <strong>{price}</strong></span></div><h3>{name}</h3><ul>{items.map(item=><li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Discuss hourly work <ArrowUpRight size={17}/></InternalLink></article>)}</div>
<div className="services-cta"><div><span className="cyan-label">COMPLIMENTARY DISCOVERY</span><h2>Start with a conversation.</h2><p>Book an initial discovery call of up to 30 minutes at no charge to discuss your goals and determine the right service. Detailed technical analysis, troubleshooting and implementation are paid work.</p></div><InternalLink to="/contact" navigate={navigate} className="primary-action">Request a discovery call <ArrowUpRight size={19}/></InternalLink></div>
<p className="pricing-disclaimer">Introductory hourly rates in USD. Freelance assignments have a one-hour minimum. Final hourly rates and estimated effort are agreed before paid work begins. Complete website projects start at $750.</p>
<div className="services-heading"><div><span className="cyan-label">HOSTING &amp; INFRASTRUCTURE</span><h2>No technical setup? No problem.</h2></div><p>You don't need hosting before contacting us. We'll help identify the right infrastructure.</p></div>
<div className="services-grid">{[
['Existing infrastructure','Project scope','We evaluate compatibility and work with your existing hosting and domain accounts.'],
['Infrastructure setup','From $150','We help configure client-owned hosting, domains and databases. This fee covers additional configuration beyond standard deployment included in your project.'],
['Managed infrastructure','Custom quote','Discuss future managed infrastructure options. Availability, provider fees, usage limits and responsibilities must be agreed before service begins.']
].map(([name,price,description])=><article className="service-card" key={name} style={{minHeight:0}}><div className="service-card-top"><div className="service-icon"><Layers3 size={26}/></div><span><strong>{price}</strong></span></div><h3>{name}</h3><p>{description}</p><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Discuss your options <ArrowUpRight size={17}/></InternalLink></article>)}</div>
<section aria-labelledby="build-assurance-heading">
<div className="services-heading"><div><span className="cyan-label">THE DA.EXE COMMITMENT</span><h2 id="build-assurance-heading">Built with confidence.<br/>Backed by accountability.</h2></div><p>The DA.EXE Build Assurance Warranty is our proposed complimentary workmanship coverage for eligible development projects, subject to final written project terms and legal review.</p></div>
<div className="services-grid">{[
['Website development','30 days'],['Custom web applications','60 days'],['Business software and dashboards','90 days'],['AI integration and automation','30 days'],['Freelance development','14 days'],['Debugging and code repair','14 days on the specific fix']
].map(([name,period])=><article className="service-card" key={name} style={{minHeight:0}}><div className="service-card-top"><div className="service-icon"><CheckCircle2 size={26}/></div><span>PROPOSED COVERAGE<strong>{period}</strong></span></div><h3>{name}</h3></article>)}</div>
<div className="services-process"><div><span className="cyan-label">WORKMANSHIP COVERAGE</span><h2>We stand behind our work.</h2><p>Eligible defects reported within the agreed warranty period are corrected without additional labor charges. No deductible applies to covered corrections.</p></div><div><h3>What is covered</h3><ul><li>Reproducible defects attributable to DA.EXE's delivered code or agreed deployment configuration.</li><li>Agreed functionality or responsive behavior that does not meet written specifications.</li><li>Security defects attributable to the delivered work, within the agreed scope.</li></ul><h3>What is not covered</h3><ul><li>New features, preference changes, and routine maintenance.</li><li>Issues caused by unauthorized modifications, third-party outages or changes, or expired hosting or domains.</li><li>Technical consulting alone does not include a repair warranty.</li></ul></div></div>
<div className="services-heading"><div><span className="cyan-label">SUPPORT RESPONSE TARGETS</span><h2>Clear expectations.</h2></div><p>Initial response targets during business days, not guaranteed resolution times. No 24/7 coverage is implied.</p></div>
<div className="services-process"><div><h3>Report a covered issue</h3><p>Email <a href="mailto:hello@daexelabs.com">hello@daexelabs.com</a> with your project reference, issue description and reproduction steps. Please do not send credentials or confidential information.</p></div><ol>{[['Critical','1 business day — application or website inaccessible'],['High','2 business days — major functionality broken'],['Standard','3 business days — minor functional defect'],['Low','5 business days — cosmetic issue']].map(([severity,target])=><li key={severity}><strong>{severity}</strong><span>{target}</span></li>)}</ol></div>
<p className="pricing-disclaimer">Proposed warranty periods begin at final delivery or production launch as specified in the written agreement. Final eligibility, coverage, support hours and remedies are subject to agreed project terms and attorney review. No guarantee of error-free or threat-free software is made. No lifetime or extended warranty is offered. Optional paid maintenance is separate and is not required for covered workmanship corrections.</p>
</section>
<div className="services-heading"><div><span className="cyan-label">ONGOING CARE</span><h2>Support beyond launch.</h2></div><p>Optional monthly support for client-owned infrastructure. Hosting, third-party fees and work outside the agreed scope are separate.</p></div>
<div className="services-grid">{[
['Essential','$99/mo',['Website monitoring','Routine updates','30 minutes of minor changes monthly','Basic support']],
['Professional','$249/mo',['Website monitoring and routine updates','2 hours of changes monthly','Priority support','Performance reviews']],
['Business','$599/mo',['Routine updates and priority support','4 development hours monthly','Application monitoring','Monthly system review']]
].map(([name,price,items])=><article className="service-card" key={name} style={{minHeight:0}}><div className="service-card-top"><div className="service-icon"><Wrench size={26}/></div><span>FROM <strong>{price}</strong></span></div><h3>{name}</h3><ul>{items.map(item=><li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Discuss support <ArrowUpRight size={17}/></InternalLink></article>)}</div>
<p className="pricing-disclaimer">Care plans are subject to availability and written scope. Included hours are monthly totals. Support windows, monitoring coverage, backups and additional work are agreed separately.</p>
<div className="services-process"><div><span className="cyan-label">COMMON QUESTIONS</span><h2>Know before you build.</h2></div><div>{[
["With AI available, why hire DA.EXE?","You absolutely can build your own website using AI. We believe technology should empower everyone to create. But generating a website is only one part of delivering a dependable digital solution. Design, functionality, security, accessibility, integrations, performance, deployment and maintenance all require careful consideration. DA.EXE combines AI-assisted development, technical judgment and real-world business experience. You're paying for problem-solving, technical execution, accountability and the time you get back to focus on your business. AI is a tool. Execution is our service."],
['Do I need hosting before contacting DA.EXE?','No. We can recommend suitable providers and guide you through creating accounts in your name.'],
['Who pays for hosting?','Normally, you pay providers directly. Any managed arrangement is quoted separately.'],
['Who owns the software and data?','Client infrastructure and business data remain under client control. Source-code ownership, licensing and reusable components are defined in writing.'],
['Does DA.EXE offer a warranty?','Our proposed Build Assurance Warranty includes 14 to 90 days of complimentary workmanship coverage depending on the service, subject to final written terms and legal review. Covered original defects are corrected without additional labor charges. Routine updates and new features are separate, and you do not need a maintenance subscription for covered corrections.'],
['Is the initial consultation free?','Yes. The initial discovery call is complimentary for up to 30 minutes. Paid technical consulting starts at $75 per hour and freelance development starts at $50 per hour, with a one-hour minimum for freelance assignments.'],
['Are prices fixed?','Published rates are starting estimates. We confirm scope, recurring expenses and a quote before work begins.'],
['Can I maintain my own software?','Yes. We can arrange a documented handoff or discuss optional ongoing care.']
].map(([q,a])=><details key={q} style={{padding:'18px 0',borderBottom:'1px solid #2e4c60'}}><summary style={{cursor:'pointer',fontWeight:600}}>{q}</summary><p style={{color:'#aabfcf',lineHeight:1.7}}>{a}</p></details>)}</div></div>
<div className="services-process"><div><span className="cyan-label">HOW WE WORK</span><h2>Clear scope.<br/>Intentional execution.</h2></div><ol><li><strong>Discover</strong><span>Tell us what you want to accomplish and what's getting in the way.</span></li><li><strong>Proposal</strong><span>We define deliverables, hosting, ownership, timeline and pricing.</span></li><li><strong>Agreement</strong><span>We confirm the written agreement and initial payment before development.</span></li><li><strong>Develop</strong><span>We build, test, and refine around the agreed scope.</span></li><li><strong>Approve &amp; deploy</strong><span>Review the finished solution and approve launch.</span></li><li><strong>Handoff</strong><span>Receive documentation and agreed access, or arrange ongoing care.</span></li></ol></div>
    <div className="services-cta"><div><span className="cyan-label">READY TO START?</span><h2>Let's make it executable.</h2><p>No pressure, no guesswork. Tell us about your project and we'll discuss the right next step.</p></div><InternalLink to="/contact" navigate={navigate} className="primary-action">Request a consultation <ArrowUpRight size={19}/></InternalLink></div><p className="pricing-disclaimer">Prices shown are starting estimates in USD, not binding quotes. Final pricing depends on scope and requirements. Hosting, domains, third-party subscriptions, and ongoing maintenance are separate unless included in a written proposal.</p>
  </section>;
}

function Projects({ navigate }) {
  return <section className="inner-page page-width"><Eyebrow index="01">THE PORTFOLIO</Eyebrow><h1>Selected <span>projects.</span></h1><p className="page-intro">A growing collection of products we believe in. Each project begins with a real problem, a new possibility, and the commitment to build something useful.</p><ProjectPreview navigate={navigate} detailed />
    <div className="project-story"><div><span className="cyan-label">THE IDEA</span><h2>Better discovery.<br />Real connection.</h2></div><div><p>For too many emerging streamers, being talented or consistent isn't enough to get noticed. UNFADEVERSE was created to open another path—a place where discovery is about people and participation, not just popularity.</p><p>The platform brings creator profiles, discovery, community interaction, and ways to stay connected into one experience. It's built around giving smaller creators a fairer opportunity to grow.</p><a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" className="inline-action accent-action">Explore UNFADEVERSE <ArrowUpRight size={19}/></a></div></div>
    <div className="features"><div><Compass size={24}/><h3>Discover</h3><p>Find emerging creators and new communities worth exploring.</p></div><div><Sparkles size={24}/><h3>Connect</h3><p>Go beyond passive viewing with creator-led community interaction.</p></div><div><Layers3 size={24}/><h3>Keep growing</h3><p>Help relationships and discovery continue beyond a live stream.</p></div></div>
    <div className="langston-section"><LangstonPreview detailed /><div className="project-story"><div><span className="cyan-label">THE OPERATIONAL CHALLENGE</span><h2>One command center.<br/>Clearer decisions.</h2></div><div><p>Field operations depend on fast, reliable answers: where revenue stands, how installation capacity is shaping up, what opportunities need follow-up, and which work needs attention.</p><p>Langston brings reporting and operational signals into an internal command-center experience for Alamo Water Softeners. Its connected systems support authorized operational insights, field coordination, and leadership visibility while keeping customer and company information within private workflows.</p><p className="private-note">Authentic Command Center screenshot dated November 30, 2026. Historical aggregate figures are shown with permission; no customer records, employee identities, or individual job information are displayed. The screenshot itself notes that some underlying values were stale at capture time.</p></div></div><div className="features"><div><Layers3 size={24}/><h3>Operational visibility</h3><p>Consolidated field performance and revenue views.</p></div><div><Compass size={24}/><h3>Capacity & opportunities</h3><p>Install planning, open estimates, and follow-up workflows.</p></div><div><Sparkles size={24}/><h3>Connected intelligence</h3><p>Authorized reporting and team-focused insights from internal systems.</p></div></div></div>
  </section>;
}

function About({ navigate }) {
  return <section className="inner-page page-width editorial-page"><Eyebrow index="02">THE STUDIO</Eyebrow><h1>Built for <span>execution.</span></h1><div className="editorial-grid"><div className="editorial-mark"><img src="/daexe-icon.png" alt="Dream Architect Executable studio emblem" /></div><div><h2>We believe the gap between an idea and reality is where the real work begins.</h2><p><strong>Dream Architect Executable (DA.EXE)</strong> is an independent digital studio focused on thoughtful products, practical systems, and new ways for people to connect. The name is our blueprint: dream boldly, architect intentionally, and make ideas executable.</p><p>We bring creativity and engineering together to make ambitious ideas useful in the real world. Our growing portfolio spans creator-facing platforms like UNFADEVERSE and private operational tools like Langston Command Center.</p><InternalLink to="/projects" navigate={navigate} className="inline-action accent-action">See our work <ArrowUpRight size={19}/></InternalLink></div></div><div className="services-process" aria-labelledby="founder-heading"><div><span className="cyan-label">MEET THE FOUNDER</span><h2 id="founder-heading">Raymond M. Williams</h2><p className="cyan-label">Founder &amp; Principal Developer</p></div><div><p>Raymond leads the design, development, and delivery of DA.EXE's digital solutions. Drawing on real-world operations leadership and hands-on software development, he approaches technology with a focus on practical business needs, thoughtful engineering, and accountable execution.</p><p>His approach is AI-powered, human-directed, and purpose-built: use the right tools to turn ideas into dependable solutions.</p><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Start a conversation <ArrowUpRight size={19}/></InternalLink></div></div><div className="value-strip"><div><Code2 size={24}/><span>WEB EXPERIENCES</span></div><div><Layers3 size={24}/><span>INTELLIGENT SYSTEMS</span></div><div><Compass size={24}/><span>PRODUCT THINKING</span></div></div></section>;
}

function Mission({ navigate }) {
  return <section className="inner-page page-width editorial-page"><Eyebrow index="03">WHAT DRIVES US</Eyebrow><h1>Dream. Design.<br /><span>Deploy.</span></h1><div className="mission-layout"><div className="mission-quote">“Create without being controlled by the creation.”</div><div><h2>Ideas should become possibilities people can actually use.</h2><p>Our mission is to close the distance between imagination and execution. We identify overlooked problems, build with intention, and keep improving until the work makes a difference.</p><p>That means simple experiences, meaningful functionality, and technology designed around the people it serves.</p><InternalLink to="/contact" navigate={navigate} className="inline-action accent-action">Start a conversation <ArrowUpRight size={19}/></InternalLink></div></div></section>;
}

function Contact() {
  const [form,setForm] = useState({name:'',email:'',company:'',service:'',hosting:'',budget:'',launch:'',maintenance:'',details:''});
  function update(key,value){setForm(previous=>({...previous,[key]:value}));}
  function submit(event){event.preventDefault();const body=`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || 'Not provided'}\nService: ${form.service}\nInfrastructure: ${form.hosting}\nDesired launch: ${form.launch || 'Flexible'}\nOngoing care: ${form.maintenance || 'Not sure yet'}\nEstimated budget: ${form.budget || 'Not sure yet'}\n\nProject details:\n${form.details}`;window.location.href=`mailto:hello@daexelabs.com?subject=${encodeURIComponent('DA.EXE Project Inquiry — '+form.service)}&body=${encodeURIComponent(body)}`;}
  return <section className="inner-page page-width contact-page"><Eyebrow index="05">PROJECT INQUIRY</Eyebrow><h1>Have an idea?<br /><span>Let's build it.</span></h1><p className="page-intro">Tell us a little about what you're building. We'll use the details to start a conversation about scope, direction, and next steps.</p><div className="contact-layout"><form className="inquiry-form" onSubmit={submit}><div className="form-row"><label>Your name<input required autoComplete="name" value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Name"/></label><label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com"/></label></div><label>Business or organization (optional)<input autoComplete="organization" value={form.company} onChange={e=>update('company',e.target.value)}/></label><label>What can we help with?<select required value={form.service} onChange={e=>update('service',e.target.value)}><option value="">Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Freelance development / hourly work</option><option>Complimentary discovery call</option><option>Not sure yet</option></select></label><label>Do you have hosting or infrastructure?<select required value={form.hosting} onChange={e=>update('hosting',e.target.value)}><option value="">Select an option</option><option>Yes, I have existing infrastructure</option><option>No, I need help setting it up</option><option>I would like to discuss managed infrastructure</option><option>Not sure what I need</option></select></label><label>Estimated budget (optional)<select value={form.budget} onChange={e=>update('budget',e.target.value)}><option value="">Select a range</option><option>Under $1,000</option><option>$1,000–$3,000</option><option>$3,000–$7,500</option><option>$7,500–$15,000</option><option>$15,000+</option><option>Not sure yet</option></select></label><label>Desired launch date (optional)<input type="date" value={form.launch} onChange={e=>update('launch',e.target.value)}/></label><label>Interested in ongoing maintenance?<select value={form.maintenance} onChange={e=>update('maintenance',e.target.value)}><option value="">Not sure yet</option><option>Yes</option><option>No</option></select></label><label>Tell us about your project<textarea required rows="6" value={form.details} onChange={e=>update('details',e.target.value)} placeholder="What problem are you solving? What would success look like? Please do not include passwords or confidential data."/></label><button className="primary-action" type="submit">Prepare project inquiry <Mail size={18}/></button><p className="form-note">This opens your email app with the information you entered. Review and send the email to submit your inquiry; nothing is sent automatically.</p></form><aside className="contact-aside"><span className="cyan-label">START WITH A CONVERSATION</span><h2>Good software begins with the right questions.</h2><p>You don't need a technical specification to reach out. Describe the challenge or opportunity in your own words.</p><a className="contact-email" href="mailto:hello@daexelabs.com"><Mail size={20}/><span>hello@daexelabs.com</span></a></aside></div></section>;
}

function App() {
  const [path, navigate] = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = routes.includes(path) ? path : '/404';
  useEffect(() => { document.title = `${labels[routes.indexOf(current)] || 'Page not found'} | Dream Architect Executable (DA.EXE)`; }, [current]);
  const nav = routes.map((route, index) => <InternalLink key={route} to={route} navigate={navigate} onClick={() => setMenuOpen(false)} className={`nav-link ${current === route ? 'active' : ''}`}>{labels[index]}</InternalLink>);
  return <main className="site-shell"><header className="site-header page-width"><InternalLink to="/" navigate={navigate} className="brand" ><img src="/daexe-icon.png" alt="" /><span className="brand-lockup"><span>DA<span className="accent-dot">.</span>EXE</span><small>DREAM ARCHITECT EXECUTABLE</small></span></InternalLink><nav className="desktop-nav" aria-label="Main navigation">{nav}</nav><InternalLink to="/contact" navigate={navigate} className="header-cta">LET'S CONNECT <ArrowUpRight size={17}/></InternalLink><button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{nav}</nav>}
    <div className="site-content" key={current}>{current === '/' ? <Home navigate={navigate}/> : current === '/services' ? <Services navigate={navigate}/> : current === '/projects' ? <Projects navigate={navigate}/> : current === '/about' ? <About navigate={navigate}/> : current === '/mission' ? <Mission navigate={navigate}/> : current === '/contact' ? <Contact/> : <section className="inner-page page-width"><h1>Page not found.</h1><InternalLink to="/" navigate={navigate} className="inline-action">Back to home <ArrowRight size={18}/></InternalLink></section>}</div>
    <footer className="site-footer page-width"><InternalLink to="/" navigate={navigate} className="footer-brand">DA<span>.</span>EXE</InternalLink><span>DREAM ARCHITECT EXECUTABLE · IDEAS MADE EXECUTABLE.</span><a href="https://github.com/DAEXELabs" target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={15}/></a></footer>
  </main>;
}

export default App;
