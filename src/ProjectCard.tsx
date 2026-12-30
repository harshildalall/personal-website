import { useRef, useState, type ReactNode } from 'react';
import type { Experience } from './content';
import './projects.css';

type Project = {
 title: string;
 facts: [label: string, value: string, detail?: string][];
 heading: string;
 rows: [string,string][];
};
export const projects: Partial<Record<string, Project>> = {
 Google: {
  title:'Google', heading:'', rows:[],
  facts:[['Role','Associate Product Manager Intern'],['Status','Incoming']]
 },
 Talentfoot: {
  title:'Talentfoot', heading:'What I built',
  facts:[['Reported to','Camille Fetter','CEO'],['Role','AI Product Manager Intern'],['Worked with','Recruiting, tech and executive teams']],
  rows:[
   ['', 'At Talentfoot, some of our best leads were what we called “lookalike clients” — companies similar to past clients in size and the roles they were hiring for.'],
   ['', 'I built an agent that goes through our past searches and placements and puts together a monthly report on who to reach out to, why they’re a good fit and what to pitch.']
  ]
 },
 Snapchat: {
  title:'Snapchat', heading:'What we presented to Snap',
  facts:[['Client','Michael Sunshine','Head of Growth Programs'],['Role','Co-Project Manager','via UConsulting at UCLA'],['Team','2 project managers','5 consultants']],
  rows:[
   ['Campus ambassadors','Have UCLA ambassadors share student deals from local businesses.'],
   ['UCLA Group Story','Post a weekly sticker prompt like “Best dining hall meal this week?”'],
   ['Campus creators','Invite fraternity and sorority members to lead campus challenges.'],
   ['Spotlight','Let students follow topics and see which interests they share with friends.']
  ]
 },
 Uber: {
  title:'Uber Eats', heading:'What we proposed for Uber Eats',
  facts:[['Client','Nathan Yang','Product Manager'],['Role','Product Management','via Product Space at UCLA'],['Team','7 members','Product, Design & Growth']],
  rows:[
   ['Ordering for a group','Save the team’s preferences for repeat orders. The AI assistant suggests restaurants that can serve the group on time and meet everyone’s dietary needs.'],
   ['Preparing large orders','Give restaurants a separate catering queue with prep timelines and packing checklists so staff can catch missing items before pickup.']
  ]
 }
};

function IntegrationMap(){
 return <div className="integrations">
  <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true"><path d="M70 50V80Q70 100 90 100H210Q230 100 230 80V50 M150 100V200 M70 250V220Q70 200 90 200H210Q230 200 230 220V250" fill="none" stroke="#ab8972" strokeWidth="1.5"/></svg>
  {[['Salesforce','Past searches'],['Apollo','Hiring contacts'],['Gumloop','Python + MCP'],['Claude','Data review'],['Perplexity','Web research']].map(([name,detail])=>
   <div key={name}>{name==='Gumloop' && <img src="/images/logos/talentfoot.webp" width="36" alt="Talentfoot"/>}{name}<small>{detail}</small></div>)}
 </div>
}

function Mockups({uber}:{uber:boolean}){
 const [preferences,setPreferences]=useState(false);
 const [wide,setWide]=useState(uber);
 const screens = preferences ? [['diet','Changing dietary preferences'],['packing','Choosing individual packaging']] : [['group','Choosing a group size'],['menus','Suggested catering menus']];
 return <figure className={wide?'expanded':''}>
  {uber && <div className="picker" role="group" aria-label="Catering assistant screens">
   {['Menu suggestions','Order preferences'].map((label,i)=><button key={label} aria-pressed={preferences===!!i} onClick={()=>setPreferences(!!i)}>{label}</button>)}
  </div>}
  <button className="screens" aria-label={wide?'Reduce mockups':'Enlarge mockups'} aria-expanded={wide} onClick={()=>setWide(!wide)}>
   {uber?screens.map(([file,alt])=><img key={file} src={'/images/projects/'+file+'.png'} alt={alt}/>):<img src="/images/projects/story.jpg" alt="UCLA dining hall sticker and Group Story replies"/>}
  </button>
  <figcaption>{uber?'AI Catering Assistant':'UCLA Group Story concept'} {wide?'↙':'↗'}</figcaption>
 </figure>
}

export function ProjectCard({item,project,children}:{item:Experience;project:Project;children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null);
 const [loaded,setLoaded]=useState(false);
 function open(){
  const dialog=ref.current!;
  setLoaded(true);
  dialog.showModal();
  dialog.scrollTop=0;
 }
 async function close(){
  const dialog=ref.current!;
  if(dialog.classList.contains('leaving')) return;
  dialog.classList.add('leaving');
  await Promise.allSettled(dialog.getAnimations().map(a=>a.finished));
  dialog.close();
  dialog.classList.remove('leaving');
  setLoaded(false);
 }
 return <>
  <button className="experience glass" aria-haspopup="dialog" onClick={open}>{children}</button>
  <dialog className="project" ref={ref} aria-label={project.title} onCancel={e=>{e.preventDefault();void close()}} onClick={e=>{if(e.target===e.currentTarget) void close()}}>
   <article>
    <button className="dismiss" aria-label="Close project" onClick={close}>×</button>
    <header><img src={'/images/logos/'+item.logo} alt=""/>{project.title}</header>
    <dl><div><dt>Timeline</dt><dd>{item.date}</dd></div>{project.facts.map(([label,value,note])=><div key={label}><dt>{label}</dt><dd>{value}{note&&<small>{note}</small>}</dd></div>)}</dl>
    {item.company==='Google' ? <div className="google-banner"><img src="/images/projects/google-wordmark.png" alt="Google"/></div> : <div className="project-body">
     <div><h3>{project.heading}</h3>{project.rows.map(([title,copy])=><div key={copy}>{title&&<h4>{title}</h4>}<p>{copy}</p></div>)}</div>
     {loaded && (item.company==='Talentfoot'?<IntegrationMap/>:<Mockups uber={item.company==='Uber'}/>)}
    </div>}
   </article>
  </dialog>
 </>
}
