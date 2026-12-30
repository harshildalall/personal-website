import { ProjectCard, projects } from './ProjectCard';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { sections, work, leadership, contact, type Section, type Experience } from './content';
import './styles.css';
import { setupScroll } from './scroll';
const id = (s: Section) => s.toLowerCase();
function ExperienceCard({item}: {item: Experience}) {
 const contents = <>
  <span className="logo-tile"><img src={`/images/logos/${item.logo}`} alt="" width="48" height="48" /></span>
  <div className="experience-copy"><h3>{item.company} <span className="role">— {item.role}</span></h3>{item.description && <p>{item.description}</p>}</div><span className="year"><span className="date-full">{item.date}</span><span className="date-short">{item.year}</span></span>
 </>;
 const project = projects[item.company];
 if (project) return <ProjectCard item={item} project={project}>{contents}</ProjectCard>;
 return <a className="experience glass" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.company} — ${item.role}, ${item.date}${item.description ? `, ${item.description}` : ''} (opens in a new tab)`}>{contents} </a>;
}
function ContactIcon({name}: {name: typeof contact[number]['icon']}) {
 if(name==='email') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>;
 if(name==='linkedin') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.1 8.2H1.7V22h3.4zM3.4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM22 13.7c0-4.1-2.2-5.9-5.1-5.9a4.4 4.4 0 0 0-4 2.2V8.2H9.5V22h3.4v-7.5c0-2 1-3.1 2.6-3.1s3 1.1 3 3.1V22H22z"/></svg>;
 return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.75-.24.75-.53v-2.1c-3.1.67-3.75-1.3-3.75-1.3-.5-1.28-1.24-1.62-1.24-1.62-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.4-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.53.4.35.76 1.03.76 2.08v3.04c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9z"/></svg>;
}
class App extends React.Component<Record<string, never>, {active: Section}> {
 state: {active: Section} = {active:'About'};
 private disposeScroll?: () => void;
 componentDidMount(){this.disposeScroll = setupScroll(current => {const active = sections.find(s=>id(s)===current) || 'About'; if(active!==this.state.active) this.setState({active});});}
 componentWillUnmount(){this.disposeScroll?.();}
 render(){const {active}=this.state;return <div className="app">
  <div className="landscape" aria-hidden="true"/><div className="shade" aria-hidden="true"/>
  <a className="skip" href="#main">Skip to content</a>
  <header className="navbar glass"><a className="brand" href="#about">Harshil Dalal</a><nav aria-label="Main navigation">{sections.map(s=><a key={s} href={`#${id(s)}`} aria-current={active===s?'location':undefined}>{s}</a>)}</nav></header>
  <nav className="waypoints" aria-label="Section progress">{sections.map(s=><a key={s} href={`#${id(s)}`} aria-label={s} aria-current={active===s?'location':undefined}><span/></a>)}</nav>
  <main id="main">
   <section className="section about" id="about" aria-labelledby="about-title"><div className="hero"><div className="hero-copy"><h1 id="about-title">Harshil Dalal</h1><p>Computer Science and Linguistics at UCLA</p><p>Interested in enterprise (B2B) and consumer-facing product management.</p><span className="hero-rule" aria-hidden="true"/></div><figure className="hero-portrait"><img src="/images/harshil-dalal.jpeg" alt="Harshil Dalal wearing a dark suit and teal tie" width="1365" height="2048" /></figure></div><a href="#work" className="down" aria-label="Scroll to Work"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v17m-7-7 7 7 7-7"/></svg></a></section>
   <section className="section" id="work" aria-labelledby="work-title"><div className="collection"><h2 id="work-title">Work</h2><div className="cards">{work.map(item=><ExperienceCard key={item.company} item={item}/>)}</div></div></section>
   <section className="section" id="leadership" aria-labelledby="leadership-title"><div className="collection"><h2 id="leadership-title">Leadership</h2><div className="cards">{leadership.map(item=><ExperienceCard key={item.company} item={item}/>)}</div></div></section>
   <section className="section contact" id="contact" aria-labelledby="contact-title"><div className="contact-content"><h2 id="contact-title">Contact Info</h2><div className="contact-links">{contact.map(c=><a key={c.label} className="social glass" href={c.href} aria-label={c.label} title={c.label} target={c.icon==='email'?undefined:'_blank'} rel={c.icon==='email'?undefined:'noopener noreferrer'}><ContactIcon name={c.icon}/></a>)}</div></div></section>
  </main>
 </div>;}
}
createRoot(document.getElementById('root')!).render(<App/>);
