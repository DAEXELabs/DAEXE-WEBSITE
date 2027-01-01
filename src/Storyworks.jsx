import { useState } from 'react';
import { ArrowUpRight, ArrowRight, BookOpen, Film, Image, Feather } from 'lucide-react';
import './Storyworks.css';

const formats = [
  { title: 'Comics', icon: BookOpen, text: 'Panel by panel. A new world on every page.' },
  { title: 'Art', icon: Image, text: 'An image can be the beginning of everything.' },
  { title: 'Films & video', icon: Film, text: 'Stories that move beyond the frame.' },
  { title: 'Written worlds', icon: Feather, text: 'Characters, places, and words worth getting lost in.' },
];

function InterestForm() {
  const [status, setStatus] = useState('idle');
  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('bot-field')) return;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
    } catch { setStatus('error'); }
  }
  return <section className="sw-join" id="join" aria-labelledby="join-title">
    <div><p className="sw-kicker">THE NEXT STORY COULD BE YOURS</p><h2 id="join-title">Bring your<br/><em>imagination.</em></h2><p>Artists, writers, filmmakers, and curious first-time creators: you’re welcome here. Tell us what you want to make.</p><p className="sw-fine">Storyworks is taking shape. This form registers your interest in contributing; creator accounts and self-service publishing are not open yet.</p></div>
    <form className="sw-form" name="project-inquiry" onSubmit={submit}>
      <input type="hidden" name="form-name" value="project-inquiry"/>
      <input type="hidden" name="service" value="DA.EXE Storyworks — Creator interest"/>
      <div hidden><label>Leave blank<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></div>
      <label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label>
      <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
      <label>Your medium<select name="company" required><option value="">Choose a medium</option>{formats.map(f=><option key={f.title}>{f.title}</option>)}<option>More than one / exploring</option></select></label>
      <label>What would you like to create?<textarea name="details" required rows={4} maxLength={5000} placeholder="Tell us about your idea, your tools, and how you use AI."/></label>
      <p className="sw-fine">We’ll use these details to respond about Storyworks. Netlify processes submissions. Please don’t include private or confidential material. Questions? <a href="mailto:hello@daexelabs.com">hello@daexelabs.com</a>.</p>
      <button type="submit" className="sw-button" disabled={status === 'sending' || status === 'success'}>{status === 'sending' ? 'Sending…' : status === 'success' ? 'Interest registered' : 'Register creator interest'}<ArrowUpRight size={18}/></button>
      <p role="status" aria-live="polite">{status === 'success' ? 'Thank you. Your creator interest has been submitted.' : status === 'error' ? 'Unable to submit. Please try again or email hello@daexelabs.com with the subject “Storyworks creator interest”.' : ''}</p>
    </form>
  </section>;
}

export default function Storyworks({ detail = false }) {
  return <div className="storyworks page-width">
    <div className="sw-masthead"><a href="/storyworks" className="sw-wordmark">DA.EXE <strong>STORYWORKS</strong></a><span>A CREATIVE BRANCH OF DREAM ARCHITECT EXECUTABLE</span></div>
    {detail ? <>
      <a className="sw-back" href="/storyworks">← Back to Storyworks</a>
      <section className="sw-debut sw-detail" aria-labelledby="debut-title"><div className="sw-type-cover" aria-label="An Orchestra of Death typographic title treatment, not final cover art"><span>STORYWORKS / 001</span><div>AN<br/><em>ORCHESTRA</em><br/>OF DEATH</div><small>RAYMOND M. WILLIAMS</small></div><div className="sw-debut-copy"><p className="sw-kicker">THE DEBUT TITLE · COMIC</p><h1 id="debut-title">An Orchestra<br/>of Death</h1><p className="sw-byline">Created by Raymond M. Williams</p><p>The first entry in DA.EXE Storyworks. An original comic by the founder of Dream Architect Executable.</p><span className="sw-status">COMING SOON</span><p>The cover, synopsis, and comic pages will be added before the reading experience opens.</p><a href="/storyworks#join" className="sw-button">Become part of Storyworks <ArrowUpRight size={18}/></a></div></section>
    </> : <>
      <section className="sw-hero"><p className="sw-kicker">HUMAN IMAGINATION. NEW POSSIBILITIES.</p><h1>Your imagination.<br/><em>Brought to life.</em></h1><div className="sw-hero-bottom"><p>A home for original comics, art, films, and stories created with human imagination and AI tools. Every world starts with someone willing to create it.</p><a href="#collection" className="sw-button">Explore Storyworks <ArrowRight size={18}/></a></div><span className="sw-hero-index" aria-hidden="true">VOL. 001 / THE BEGINNING</span></section>
      <section id="collection" className="sw-collection" aria-labelledby="collection-title"><div className="sw-section-heading"><p className="sw-kicker">THE FIRST CHAPTER</p><h2 id="collection-title">A story to start it all.</h2><span>001 / DEBUT</span></div><article className="sw-debut"><a href="/storyworks/an-orchestra-of-death" className="sw-type-cover" aria-label="View An Orchestra of Death, the debut comic"><span>STORYWORKS / 001</span><div>AN<br/><em>ORCHESTRA</em><br/>OF DEATH</div><small>RAYMOND M. WILLIAMS</small></a><div className="sw-debut-copy"><p className="sw-kicker">STORYWORKS ORIGINAL · COMIC</p><h3>An Orchestra<br/>of Death</h3><p className="sw-byline">Created by Raymond M. Williams</p><p>Every creative home needs a first story. This is ours. Introducing the debut comic from DA.EXE Storyworks.</p><span className="sw-status">COMING SOON</span><a className="sw-text-link" href="/storyworks/an-orchestra-of-death">Meet the debut title <ArrowUpRight size={18}/></a></div></article></section>
      <section className="sw-formats" aria-labelledby="formats-title"><p className="sw-kicker">NO SINGLE WAY TO TELL A STORY</p><h2 id="formats-title">Different mediums.<br/><em>Endless possibilities.</em></h2><div>{formats.map(({ title, icon: Icon, text })=><article key={title}><Icon size={25} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="sw-principles" aria-labelledby="principles-title"><h2 id="principles-title">Human imagination<br/>at the center.</h2><div><p>AI-generated and AI-assisted work belong here. So do the people directing the ideas, making the choices, and shaping the story.</p><p>Our publishing approach: credit the people involved, explain how AI was used, share work you have the rights to publish, and respect fellow creators.</p><a href="#join" className="sw-text-link">Help write the next chapter <ArrowRight size={18}/></a></div></section>
      <InterestForm/>
    </>}
    <div className="sw-colophon"><span>DA.EXE STORYWORKS</span><span>IMAGINATION IS THE BEGINNING.</span><a href="/">Dream Architect Executable ↗</a></div>
  </div>;
}
